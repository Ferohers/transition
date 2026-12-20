import assert from 'node:assert/strict';
import { withRoutes } from './scenario.mjs';

export async function checkServerQueue(page, events) {
  const item = { id: 'smoke-pending-hive', kind: 'inbox_wake', text: '[HIVE] Review the completed task' };
  let queues = { god: [item] };
  const snapshot = '**/api/v1/queues?groupedOnly=true';
  const submissions = [];
  const record = request => {
    if (/\/api\/v1\/pty\/(submit|write)$/.test(request.url())) submissions.push(request.url());
  };
  page.on('request', record);
  try {
    await withRoutes(page, async intercept => {
      await intercept(snapshot, route => route.fulfill({ json: { ok: true, queues } }));
      await page.locator('nav [data-agent-name]').filter({ hasText: 'Smoke Orchestrator' }).click();
      await page.locator('[data-god-tab="messages"]').click();
      events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', item } }));
      const panel = page.locator('[data-queue-panel]');
      const pending = panel.getByText(item.text, { exact: true });
      await pending.waitFor();
      queues = {};
      events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', deliveredId: item.id } }));
      await pending.waitFor({ state: 'hidden' });
      console.log('God’s pending Hive message cleared on delivery without reloading');
      const compact = { id: 'compact-1', kind: 'compact', source: 'server-compact', text: '/compact',
        state: 'queued', lastError: 'draft-in-box' };
      queues = { god: [compact] };
      const notify = () => events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', item: compact } }));
      notify();
      await panel.getByText('/compact', { exact: true }).waitFor();
      await panel.getByText(/terminal has unsent text/).waitFor({ timeout: 3000 });
      compact.state = 'stuck';
      compact.lastError = 'still-in-box';
      notify();
      await panel.getByText('Not confirmed', { exact: true }).waitFor({ timeout: 3000 });
      assert.equal(await panel.locator('[data-stuck-press], [data-stuck-retype]').count(), 0);
      queues = {};
      events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', admittedId: compact.id } }));
      await panel.getByText('/compact', { exact: true }).waitFor({ state: 'hidden' });
      console.log('Server compact holds and recovery avoid browser terminal actions');
      const draft = { id: 'smoke-queued-draft', kind: 'human', text: 'Queue fixture draft', priority: 1 };
      queues = { god: [draft] };
      events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', item: draft } }));
      await panel.getByText(draft.text, { exact: true }).waitFor();
      const path = `/api/v1/queues/${draft.id}`;
      // Keep the fixture consistent if a background refresh arrives during an edit.
      const mutations = `**${path}**`;
      await intercept(mutations, route => {
        const request = route.request();
        if (request.method() === 'PATCH') draft.text = request.postDataJSON().text;
        if (request.method() === 'POST') draft.priority = 0;
        if (request.method() === 'DELETE') queues = {};
        return route.fulfill({ json: { ok: true } });
      });
      const action = async (method, name, suffix = '') => {
        const [response] = await Promise.all([
          page.waitForResponse(r => r.request().method() === method && new URL(r.url()).pathname === path + suffix),
          panel.getByRole('button', { name, exact: true }).click(),
        ]);
        assert.ok(response.ok(), `${method} ${path}${suffix} failed`);
        return response.request();
      };
      await panel.getByRole('button', { name: 'Edit', exact: true }).click();
      const edited = 'Queue fixture edited';
      await panel.getByRole('textbox').fill(edited);
      assert.deepEqual((await action('PATCH', 'Save')).postDataJSON(), { text: edited });
      await panel.getByText(edited, { exact: true }).waitFor();
      await action('POST', 'Send now', '/send-now');
      assert.equal(await page.evaluate(() => localStorage.getItem('cth.messageQueues')), null);
      await action('DELETE', 'Remove from queue');
      await panel.waitFor({ state: 'hidden' });
    });
  } finally {
    page.off('request', record);
  }
  assert.deepEqual(submissions, [], 'Only the server may deliver a queued message to a PTY');
  console.log('Queue edit, promotion and cancellation used the server receipt');
}

export async function checkSendReceipts(page, events) {
  await page.locator('nav [data-screen="home"]').click();
  // Exercise the receipt across a server ID change without launching a model.
  return withRoutes(page, async intercept => {
    await intercept('**/api/v1/agents/god/messages', route => route.fulfill({
      json: { ok: true, item: { id: 'smoke-server-queue-id', createdAt: Date.now() } },
    }));
    const input = page.locator('[data-office-pane="home"]:not([data-office-preparing]) [data-home-input]');
    // Opening a resident can change the remembered recipient.
    await input.locator('[data-home-to]').click();
    await input.getByRole('option', { name: /Smoke Orchestrator/ }).click();
    const composer = input.locator('textarea').first();
    await composer.fill('Check the delivery receipt');
    const [submitted] = await Promise.all([
      page.waitForResponse('**/api/v1/agents/god/messages'),
      composer.press('Enter'),
    ]);
    assert.ok(submitted.ok());
    const { item } = await submitted.json();
    await page.locator('[data-home-receipt="queued"]').waitFor();
    const signal = event => events.send(JSON.stringify({
      channel: 'queue:changed', payload: { agentId: 'god', ...event },
    }));
    signal({ admittedId: item.id });
    await page.locator('[data-home-receipt="admitted"]').getByText('Queued in OpenCode', { exact: true }).waitFor();
    // Keep real time through reconnect and mail. Give both states the same
    // dismissal window, including the exit animation that starts at expiry.
    await page.clock.install();
    const advancePastExpiry = async () => {
      await page.clock.fastForward(5000);
      await page.clock.runFor(250);
    };
    signal({ deliveredId: item.id });
    const received = page.locator('[data-home-receipt="has"]');
    await received.getByText('Received by Smoke Orchestrator').waitFor({ timeout: 5000 });
    await received.hover();
    await advancePastExpiry();
    await received.waitFor({ state: 'hidden', timeout: 2000 });

    await intercept('**/api/v1/agents/god/messages', route => route.fulfill({
      status: 503, json: { ok: false },
    }));
    await composer.fill('Check the error receipt');
    await composer.press('Enter');
    const failed = page.locator('[data-home-receipt="failed"]');
    await failed.waitFor();
    await advancePastExpiry();
    assert.ok(await failed.isVisible(), 'A failed send stays visible until dismissed');
    await failed.getByRole('button', { name: 'Dismiss' }).click();
    await page.clock.fastForward(200);
    await failed.waitFor({ state: 'hidden' });
    console.log('Delivered receipts expire on hover and failed sends stay visible until dismissed');
  });
}
