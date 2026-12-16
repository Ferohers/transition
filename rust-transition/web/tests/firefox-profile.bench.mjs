// Only for disposable containers with the two synthetic hosts mapped to loopback.
import assert from 'node:assert/strict';
import { renameSync, unlinkSync, writeFileSync, utimesSync } from 'node:fs';
import { createServer } from 'node:http';
import { lookup } from 'node:dns/promises';
import { setTimeout as delay } from 'node:timers/promises';

const phase = process.env.OFFICE_FIREFOX_FIXTURE;
assert.ok(['fresh', 'restart', 'cleared', 'signed-out', 'reset', 'active', 'expired'].includes(phase));
const hosts = ['alpha.example.test', 'beta.other.test'];
for (const host of hosts) assert.equal((await lookup(host)).address, '127.0.0.1');
const manage = 'http://127.0.0.1:3110/api/v1/browser/manage';
async function api(path = '', body = {}) {
  const res = await fetch(manage + path, path ? {
    method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body),
  } : {});
  const result = await res.json();
  assert.ok(result.ok, result.error);
  return result;
}
const first = await api();
assert.equal(first.activeSessions, 0);
assert.ok(first.domains.every(d => hosts.includes(d.domain)));
if (phase === 'fresh') assert.equal(first.stats.cookies, 0);
const visits = [], reports = [];
const server = createServer((req, res) => {
  const host = req.headers.host.split(':')[0];
  const path = req.url;
  if (path.startsWith('/result/')) {
    reports.push([host, path]);
    return res.end();
  }
  if (path === '/favicon.ico') return res.end();
  const cookies = req.headers.cookie || '';
  visits.push([host, path, cookies.includes('normal=1'), cookies.includes('transient=1')]);
  if (path === '/login') res.setHeader('Set-Cookie', [
    'normal=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600',
    'transient=1; Path=/; HttpOnly; SameSite=Lax',
  ]);
  if (path === '/logout') res.setHeader('Set-Cookie', [
    'normal=; Path=/; HttpOnly; Max-Age=0', 'transient=; Path=/; HttpOnly; Max-Age=0',
  ]);
  res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'});
  res.end(`<script>
    const login=location.pathname==='/login';
    if(login) localStorage.setItem('owner',location.hostname);
    if(location.pathname==='/logout') localStorage.clear();
    const present=localStorage.getItem('owner')===location.hostname;
    const db=indexedDB.open('fixture',1);
    db.onupgradeneeded=()=>db.result.createObjectStore('owner');
    db.onsuccess=()=>{
      const store=db.result.transaction('owner','readwrite').objectStore('owner');
      if(login) store.put(location.hostname,1);
      store.get(1).onsuccess=e=>fetch('/result/'+present+'/'+(e.target.result===location.hostname));
    };
  </script>`);
});
await new Promise(resolve => server.listen(38081, '127.0.0.1', resolve));
async function open(i, path, cookies, local, indexed) {
  const host = hosts[i];
  const before = reports.length;
  await api('/open', {mode:'live',url:'http://'+host+':38081/'+path});
  for (let n=0;n<60 && reports.length===before;n++) await delay(100);
  assert.deepEqual(visits.splice(0), [[host,'/'+path,cookies,cookies]], 'no unsolicited startup visit');
  assert.deepEqual(reports.splice(0), [[host,'/result/'+local+'/'+indexed]]);
}
async function close() {
  const b=await api('/close');
  assert.ok(b.saved && !b.operatorRunning && b.nativeProfile);
}
const dir = first.runtimeDir + '/operator/operator/.agent-browser/sessions';
try {
  if (phase === 'fresh') {
    await open(0,'login',false,true,true);
    await open(1,'login',false,true,true);
    // A failed write must leave the live Firefox available for recovery.
    renameSync(dir,dir+'.fixture');
    try {
      writeFileSync(dir,'blocked',{flag:'wx'});
      const failed = await fetch(manage+'/close',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
      assert.equal((await failed.json()).ok,false);
      assert.equal((await api()).operatorRunning,true);
    } finally {
      unlinkSync(dir);
      renameSync(dir+'.fixture',dir);
    }
  } else if (phase === 'restart') {
    await open(0,'check',true,true,true);
    await open(1,'check',true,true,true);
    await close();
    await api('/clear',{scope:'history'});
    await api('/clear',{scope:'domain',domain:hosts[0]});
  } else if (phase === 'cleared') {
    await open(0,'check',false,false,false);
    await open(1,'logout',true,false,true);
  } else if (phase === 'signed-out') {
    await open(1,'check',false,false,true);
    await close();
    await api('/clear',{scope:'all'});
  } else if (phase === 'reset') {
    assert.equal(first.nativeProfile,false);
    await open(1,'check',false,false,false);
    await open(0,'login',false,true,true);
    // Stop the container with Firefox still open.
  } else if (phase === 'active') {
    await open(0,'check',true,true,true);
    await close();
    utimesSync(dir+'/operator-operator.json',1,1);
  } else {
    await open(0,'check',false,false,false);
  }
  if (phase !== 'reset' && (await api()).operatorRunning) await close();
  console.log('Firefox profile passed',phase);
} finally { server.close(); }
