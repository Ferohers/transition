import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Only invoked inside delivery.bench's fresh, isolated Office and loopback model.
// Exercise actual broker identities and CLI operations. The fixture supplies the
// files and review decisions so a model cannot make this test nondeterministic.
export async function projectReview({ api, base, home, project, modelId, config, isolation, poll }) {
  const agents = ['god', 'author', 'editor'].map(id => ({
    id, name: id, isGod: id === 'god', provider: 'opencode', cwd: project, model: modelId,
    capabilities: id === 'author' ? ['writing'] : ['review']
  }));
  await api('/api/v1/roster', 'PUT', { agents, archived: [], restorable: [] });
  for (const hive of agents) {
    const result = await api('/api/v1/pty/spawn', 'POST', {
      id: 'pty-' + hive.id, cwd: project, command: 'opencode', args: [], provider: 'opencode',
      hive, env: { ...isolation, OPENCODE_CONFIG_CONTENT: config }
    });
    assert.ok(result.ok);
  }
  function run(agent, args, expected = 0) {
    const { stdout, stderr, status } = spawnSync(join(home, 'hive/bin/md-hive'), args, {
      cwd: project, encoding: 'utf8', timeout: 20000, env: {
        HOME: home, PATH: process.env.PATH, MD_SERVER_URL: base,
        AGENT_DIR: join(home, 'hive/agents', agent)
      }
    });
    assert.equal(status, expected, [agent, args[0], stdout, stderr].join(' '));
    return expected ? stdout : JSON.parse(stdout);
  }
  const criteria = ['candidates', '--cwd', project, '--requires-capability', 'writing'];
  const god = (...args) => run('god', args);
  const task = async id => (await api('/api/v1/hive/tasks')).tasks.find(card => card.id === id);
  const pickedUp = (agent, id) => poll(async () => {
    const rows = await api('/api/v1/diagnostics/delivery-timings?agentId=' + agent);
    return rows.find(row => row.taskId === id);
  }, row => row?.provider?.firstTextAt != null, 30000);
  await poll(() => god(...criteria), result => result.candidates[0]?.id === 'author', 30000);
  assert.match(run('editor', criteria, 1), /operator/);
  const dispatch = ['dispatch', '--task', 'draft', '--title', 'Prepare JSON', '--to', 'author',
    '--cwd', project, '--requires-capability', 'writing', '--artifact', 'report.json', '--selection-reason', 'specialty'];
  const { assignmentReceipt } = god(...dispatch).task;
  assert.ok(assignmentReceipt);
  assert.equal(god(...dispatch).task.assignmentReceipt, assignmentReceipt);
  assert.equal(god('dispatch', '--task', 'review', '--to', 'editor', '--title', 'Review',
    '--requires-approved', 'draft').deferred, true);
  await pickedUp('author', 'draft');
  const finish = ['complete', '--task', 'draft', '--receipt', assignmentReceipt, '--summary', 'Ready'];
  writeFileSync(join(project, 'report.json'), '{bad');
  assert.match(run('author', finish, 1), /report.json/);
  writeFileSync(join(project, 'report.json'), '{"ok":true}');
  assert.equal(run('author', finish).verification.result, 'verified');
  assert.equal(run('author', finish).alreadyDone, true);
  assert.equal((await task('review')).status, 'todo');
  const approve = ['approve', '--task', 'draft'];
  god(...approve);
  god(...approve);
  await pickedUp('editor', 'review');
  const review = await task('review');
  assert.equal(review.assignee, 'editor');
  run('editor', ['complete', '--task', 'review', '--receipt', review.assignmentReceipt, '--summary', 'Reviewed']);
  const history = god('history', '--task', 'draft');
  assert.equal(history.events.filter(e => e.changes.includes('approved')).length, 1);
  assert.equal(history.events.filter(e => e.changes.includes('assigned')).length, 1);
  const choices = history.events.filter(e => e.staffing);
  assert.equal(choices.length, 1);
  assert.equal(choices[0].staffing.basis, 'specialty');
  assert.equal(choices[0].staffing.residents.author, 'ready');
  assert.equal(choices[0].staffing.residents.editor, 'capability');
  await api('/api/v1/hive/tasks/draft/preference', 'POST', { ...history.feedback, preference: 'prefer' });
  const result = await poll(() => god(...criteria), r => r.candidates[0]?.id === 'author');
  const { evidence } = result.candidates[0];
  assert.equal(evidence.prefer, 1);
  assert.equal(evidence.approvedMatches, 1);
  assert.equal((await task('review')).status, 'done');
  for (const { id } of agents) await api('/api/v1/pty/kill', 'POST', { id: 'pty-' + id });
  console.log('Project review passed. God, author and editor completed the approved chain.');
}
