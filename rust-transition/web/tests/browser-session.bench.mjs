// Run only in a disposable Office container. Use the three phases in AGENTS.md.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { lookup } from 'node:dns/promises';
import { setTimeout as delay } from 'node:timers/promises';

const phase = process.env.OFFICE_BROWSER_FIXTURE;
assert.ok(['fresh', 'restart', 'signed-out'].includes(phase));
const host = 'alpha.example.test';
assert.equal((await lookup(host)).address, '127.0.0.1');
const page = 'http://' + host + ':38081/';
const manage = 'http://127.0.0.1:3110/api/v1/browser/manage';
async function api(path = '', body = {}) {
  const res = await fetch(manage + path, !path ? {} : {
    method: 'POST', headers: {'content-type':'application/json'}, body:JSON.stringify(body),
  });
  const reply = await res.json();
  assert.ok(!JSON.stringify(reply).includes('private-marker'));
  return reply;
}
const snapshot = await api();
assert.ok(snapshot.ok && snapshot.activeSessions === 0);
assert.ok(snapshot.domains.every(site => ['example.test',host].includes(site.domain)));
if (phase === 'fresh') assert.equal(snapshot.stats.cookies, 0);
const visits = [];
const server = createServer((req, res) => {
  const cookies = req.headers.cookie || '';
  if (req.url === '/signin') {
    res.setHeader('Set-Cookie','normal=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=600');
    res.writeHead(302, {location:'/home'});
    res.end();
    return;
  }
  if (req.url === '/signout') {
    res.setHeader('Set-Cookie','normal=; Path=/; HttpOnly; Max-Age=0');
  }
  if (req.url === '/home') {
    visits.push({normal:cookies.includes('normal=1'), imported:cookies.includes('scope=private-marker')});
  }
  res.writeHead(200, {'Content-Type':'text/html', 'Cache-Control':'no-store'});
  res.end('<body>Office test</body>');
});
await new Promise(resolve => server.listen(38081,'127.0.0.1',resolve));
const open = async path => {
  const result = await api('/open', {mode:'live',url:page + path});
  assert.ok(result.ok, result.error);
  assert.equal((await api()).control, 'operator');
};
const close = async () => {
  const result = await api('/close');
  assert.ok(result.saved && !result.operatorRunning, result.error);
};
const upload = entries => api('/import', {payload:JSON.stringify(entries)});
const valid = {domain:'example.test', hostOnly:false, name:'scope', value:'private-marker',
  expirationDate:Date.now()/1000+3600, httpOnly:true, path:'/', sameSite:'lax', secure:false};
try {
  if (phase === 'fresh') {
    const imported = await upload([valid]);
    assert.equal(imported.verifiedCookies,1,imported.error);
    for (const invalid of [{domain:'invalid domain'}, {partitionKey:{topLevelSite:'https://example.test'}}, {expirationDate:1}]) {
      assert.equal((await upload([{...valid,name:'bad',...invalid},valid])).ok,false);
      assert.equal((await api()).stats.cookies,1);
    }
    await open('signin');
    const results = await Promise.all([upload([valid]),upload([{...valid,domain:'invalid domain'}])]);
    assert.ok(results.every(result => result.ok === false));
    assert.equal((await api()).operatorRunning,true);
  } else {
    await open('home');
  }
  for(let i=0; i<40 && !visits.length; i++) await delay(100);
  assert.deepEqual(visits.at(-1),{normal:phase !== 'signed-out',imported:true});
  if (phase === 'restart') await open('signout');
  await close();
  if (phase === 'signed-out') {
    assert.equal((await api()).stats.cookies,1);
    assert.equal((await api('/clear',{scope:'domain',domain:'example.test'})).stats.cookies,0);
  }
  console.log('Browser session passed',phase);
} finally { server.close(); }
