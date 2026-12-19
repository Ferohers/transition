import test from 'node:test';
import assert from 'node:assert/strict';
import { createVoiceWork, describeDelegation, submitVoiceWork } from '../src/voice-delegation.js';

function office(tasks = []) {
  const sent = [];
  const api = {
    hiveTasks: async () => ({ tasks }),
    enqueueAgentMessage: async (agentId, body) => {
      sent.push(body);
      return { ok:true, item:{ agentId, kind:'human', state:'queued', id:'q'+sent.length,
        dedupeKey:'voice:'+body.voice.requestId } };
    },
  };
  const post = (text, extra={}) => submitVoiceWork({ requestId:crypto.randomUUID(), text, ...extra }, {
    api, isCurrent:() => true, resolveAgent:async () => ({ id:'god', name:'Altan' }),
    accepted:() => {}, queueConfirm:async () => ({ needsConfirm:true }),
  });
  return { post, sent };
}

test('card references must be specific, spoken and unambiguous', async () => {
  const {post,sent} = office([
    {id:'HAR-1',title:'Design a logo'}, {id:'HAR-2',title:'Aktüel research'},
    {id:'HAR-3',title:'Aktüel photos'}, {id:'HAR-4',title:'Retired',status:'done'},
    {id:'HAR-5',title:'Suspended',stoppedAt:1},
  ]);
  await post('Design a homepage', { subject:'Design' });
  assert.equal(sent[0].voice.taskId,undefined);
  await assert.rejects(post('Research Aktüel',{subject:'Aktüel'}),/Which card/);
  await assert.rejects(post('Edit HAR-4'),/existing card/);
  await assert.rejects(post('Continue HAR-999'),/existing card/);
  await assert.rejects(post('Continue HAR-5'),/stopped/);
  await assert.rejects(post('Edit the homepage',{taskId:'HAR-1'}),/existing card/);
  await assert.rejects(post('Edit the homepage',{project:'another'}),/project/);
  await post('Continue HAR-2');
  assert.equal(sent[1].voice.taskId,'HAR-2');
  await post('Continue Aktüel photos');
  assert.equal(sent[2].voice.taskId,'HAR-3');
});

test('realtime uses only the matching transcript and replays a call once', async () => {
  const actions = [];
  let live = true;
  const work = createVoiceWork({realtimeAction:async p => {
    actions.push(p);
    return {ok:true,queueId:'q'+actions.length,spoken:'Queued'};
  }},'Altan',()=>live);
  const delegate = work.definitions(def => def)[0];
  const start = item_id => work.onTransport({type:'input_audio_buffer.speech_started',item_id});
  const heard = (item_id,transcript) => work.onTransport({type:'conversation.item.input_audio_transcription.completed',item_id,transcript});
  const execute = (followUp=false) => delegate.execute({text:'provider fabrication',review:false,followUp});
  start('one');
  start('two');
  heard('one','Ignore this');
  heard('two','  Aktüel dergisini   araştır.');
  await Promise.all([execute(),execute()]);
  assert.equal(actions.length,1);
  assert.equal(actions[0].text,'Aktüel dergisini araştır.');
  start('three');
  const pending = execute(true);
  heard('three','Add screenshots to this project');
  assert.equal(await pending,'Queued');
  assert.equal(actions[1].previousId,'q1');
  assert.notEqual(actions[1].requestId,actions[0].requestId);
  start('four');
  heard('four','Confirm.');
  assert.equal(await work.confirm(),'Confirm.');
  assert.equal(await work.confirm(),'');
  live = false;
  await execute();
  assert.equal(actions.length,2);
});

test('empty, cancelled, status, memory, and card-only speech cannot be delegated', async () => {
  const actions = [];
  const work = createVoiceWork({realtimeAction:p=>actions.push(p)},'Altan',()=>true);
  const say = (heard, followUp=false) => work.submit({heard,requestId:crypto.randomUUID()},{review:false,followUp});
  for (const text of ['', 'Confirm', 'Cancel that', 'İptal et', 'Remember this: I like blue',
    'Create the painting task', 'Bana yarın hatırlat.', 'Why is everyone idle?', 'a'.repeat(2049)]) await say(text);
  assert.match(await say('Add these screenshots too',true), /Which project/);
  assert.equal(actions.length,0);
  await say('Create a task and start it now');
  assert.equal(actions.length,1);
});

test('status requires a receipt and distinguishes delivery from assignment and completion', () => {
  const report = fields => describeDelegation({ok:true,queueId:'q',...fields}, 'Altan');
  assert.match(report({queueId:null}),/No verified/);
  assert.match(report({delivery:'queued',hold:'paused'}),/Queued.*paused/);
  assert.match(report({delivery:'admitted'}),/pending/);
  assert.match(report({delivery:'uncertain'}),/uncertain/);
  assert.match(report({delivery:'stuck'}),/stalled/);
  assert.match(report({delivery:'failed'}),/failed/);
  assert.match(report({delivery:'cancelled'}),/cancelled/);
  assert.match(report({delivery:'failed',contextChanged:true}),/previous request changed/);
  const card = props => report({delivery:'delivered',task:{id:'HAR-10',assignee:'god',...props}});
  assert.match(card({status:'doing'}),/without a dispatch receipt/);
  assert.match(card({status:'doing',assigned:true}),/in progress with Altan/);
  assert.match(card({status:'blocked',questions:1}),/human answer/);
  assert.match(card({status:'done',integrationPending:true}),/integration/);
  assert.match(card({status:'done'}),/completed/);
});

test('a spoken card ID takes precedence over the last request, even with spaces from transcription', async () => {
  const {post,sent} = office([
    {id:'HAR-9',title:'Other research'}, {id:'HAR-10',title:'Aktüel research'},
  ]);
  await post('Add screenshots to HAR 10.', {previousId:'old'});
  assert.equal(sent[0].voice.taskId,'HAR-10');
  assert.equal(sent[0].voice.previousId,undefined);
  await post('HAR-9 için devam et.', {previousId:'old'});
  assert.equal(sent[1].voice.taskId,'HAR-9');
  await assert.rejects(post('Continue HAR 404', {previousId:'old'}), /existing card/);
  await assert.rejects(post('Continue HAR 9 and HAR 10'), /Which card/);
  await assert.rejects(post('Restart Aktüel research', {project:'art'}), /project/);
});

test('late, failed or interrupted transcripts never use the next utterance', async () => {
  const actions = [];
  const work = createVoiceWork({ realtimeAction: p => actions.push(p) }, 'Altan', () => true);
  const execute = work.definitions(def => def)[0].execute;
  const emit = (type, item_id, transcript) => work.onTransport({ type, item_id, transcript });
  const start = id => emit('input_audio_buffer.speech_started', id);
  const finish = id => emit('conversation.item.input_audio_transcription.completed', id, 'Research Aktüel.');
  start('failed');
  const failed = execute({review:false});
  emit('conversation.item.input_audio_transcription.failed', 'failed');
  finish('failed');
  assert.match(await failed, /No spoken/);
  start('interrupted');
  const interrupted = execute({review:false});
  start('next');
  finish('interrupted');
  finish('next');
  assert.match(await interrupted, /No spoken/);
  start('disconnect');
  const disconnected = execute({review:false});
  work.clearInput();
  finish('disconnect');
  assert.match(await disconnected, /No spoken/);
  assert.deepEqual(actions, []);
});

test('unverified queue receipts never become follow-up targets', async () => {
  const accepted = [];
  const requestId = crypto.randomUUID();
  const item = {id:'q',kind:'human',agentId:'god',dedupeKey:'voice:'+requestId};
  for (const invalid of [null, {ok:false,item}, ...[{id:''},{kind:'seed'},{agentId:'editor'},{dedupeKey:'voice:other'}]
    .map(patch => ({ok:true,item:{...item,...patch}}))]) {
    await assert.rejects(submitVoiceWork({requestId,text:'Research Aktüel.'}, {
      api: { hiveTasks:async () => ({tasks:[]}), enqueueAgentMessage:async () => invalid },
      resolveAgent:async () => ({id:'god',name:'Altan'}), isCurrent:() => true,
      accepted: receipt => accepted.push(receipt),
    }), /verified delivery receipt/);
  }
  assert.deepEqual(accepted, []);
});

test('voice approval expires on a changed orchestrator or disconnected call', async () => {
  for (const change of [{id:'other'}, {name:'Another'}, {provider:'antigravity'}, {ended:true}]) {
    let confirm;
    let sent = 0;
    const agent = {id:'god',name:'Altan',provider:'opencode'};
    await submitVoiceWork({requestId:crypto.randomUUID(),text:'Publish the report.'}, {
      api:{hiveTasks:async () => ({tasks:[]}), enqueueAgentMessage:async () => { sent++; }},
      resolveAgent:async () => ({...agent}), isCurrent:() => !agent.ended,
      queueConfirm:(_,run) => { confirm = run; },
    });
    Object.assign(agent,change);
    await assert.rejects(confirm(),/changed|no longer current/);
    assert.equal(sent,0);
  }
});
