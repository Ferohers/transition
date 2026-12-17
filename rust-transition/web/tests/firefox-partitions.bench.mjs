// Disposable, network-isolated Firefox only. Simulate two native cookie jars
// sharing the exact key Office has been asked to restore.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { lookup } from 'node:dns/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
const phase = process.env.OFFICE_PARTITION_FIXTURE;
assert.ok(['first','import','resume'].includes(phase));
const a='alpha.example.test', b='beta.other.test', c='gamma.last.test';
for(const h of [a,b,c]) assert.equal((await lookup(h)).address,'127.0.0.1');
const base='http://127.0.0.1:3110/api/v1/browser/manage';
async function call(path='',data={}) {
  const r=await fetch(base+path,path?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});
  const v=await r.json();
  assert.ok(v.ok,v.error);
  return v;
}
const status=await call();
assert.equal(status.activeSessions,0);
assert.ok(status.domains.every(row=>[a,b,c,'.other.test','other.test','last.test'].includes(row.domain)));
const session=status.runtimeDir+'/operator/operator/';
let received=[];
const server=createServer((req,res)=>{
  const host=req.headers.host.split(':')[0];
  if(req.url==='/start')res.setHeader('Set-Cookie',[
    'theme=plain; Path=/; Max-Age=3600; HttpOnly; SameSite=Lax',
    'short=test; Path=/; HttpOnly; SameSite=Lax',
  ]);
  if(req.url==='/check') {
    const cookies=(req.headers.cookie||'').split('; ');
    received.push([host,cookies.includes('theme=updated'),cookies.includes('short=test'),cookies.includes('fresh=synthetic'),cookies.includes('theme=isolated')]);
  }
  res.end('ok');
});
await new Promise(resolve=>server.listen(38081,'127.0.0.1',resolve));
const open=(host,path)=>call('/open',{mode:'live',url:'http://'+host+':38081/'+path});
const close=async()=>assert.equal((await call('/close')).saved,true);
try {
  if (phase==='first') {
    assert.equal(status.stats.cookies,0);
    await open(a,'start');
    await close();
  } else {
    if (phase==='import') {
      assert.equal(status.nativeProfile,true);
      const batch=['other.test','last.test'].map(domain=>({domain:'.'+domain,hostOnly:false,name:'fresh',value:'synthetic',path:'/',expirationDate:Date.now()/1000+3600,secure:false,httpOnly:true,sameSite:'lax'}));
      batch.push({...batch[0],domain:a,hostOnly:true,name:'theme',value:'updated'});
      const db=new DatabaseSync(session+'firefox-profile/cookies.sqlite');
      try {
        const cols=db.prepare('PRAGMA table_info(moz_cookies)').all().map(col=>col.name).filter(name=>name!=='id');
        assert.ok(cols.every(col=>/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(col)));
        // Force the upper half of a second. Firefox rounds this expiry up in the driver.
        const select=cols.map(col=>col==='originAttributes'?'?':col==='value'?"'isolated'":col==='expiry'?'expiry - (expiry % 1000) + 750':col);
        const inserted=db.prepare('INSERT INTO moz_cookies ('+cols.join(',')+') SELECT '+select.join(',')+' FROM moz_cookies WHERE name=? AND host=? AND originAttributes=?').run('^partitionKey=%28http%2Cother.test%29','theme',a,'');
        assert.equal(inserted.changes,1);
      } finally {db.close();}
      assert.equal((await call('/import',{payload:JSON.stringify(batch)})).verifiedCookies,3);
    }
    for(const host of [a,b,c]) await open(host,'check');
    for(let i=0; i<30 && received.length<3; i++) await delay(100);
    assert.deepEqual(received,[[a,true,true,false,false],[b,false,false,true,false],[c,false,false,true,false]]);
    await close();
    const doc=JSON.parse(readFileSync(session+'.agent-browser/sessions/operator-operator.json','utf8'));
    assert.equal(doc.cookies.filter(row=>row.name==='theme').length,2,'both native partitions preserved');
  }
  console.log('Partition fixture passed',phase);
} finally {server.close();}
