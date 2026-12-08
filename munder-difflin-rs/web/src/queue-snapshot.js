// Keep queue reads ordered with the server events that invalidate them.
export function createQueueSnapshot(read, publish) {
  let queues = {};
  let revision = 0;
  let pending;
  let received = false;

  function seed(value) {
    if (received) return;
    queues = value;
    publish(queues, { resync: true });
  }

  function refresh(event) {
    revision++;
    const id = event?.deliveredId || event?.cancelledId || event?.admittedId || event?.unconfirmedId;
    const agent = event?.agentId;
    if (id && agent) {
      received = true;
      if (queues[agent]) {
        queues = { ...queues, [agent]: queues[agent].filter(item => item.id !== id) };
      }
      publish(queues, event);
    }
    if (pending) return pending;
    pending = (async () => {
      let reading;
      do {
        reading = revision;
        const next = await read().catch(() => null);
        if (reading === revision && next) {
          received = true;
          queues = next;
          publish(queues, { resync: true });
        }
      } while (reading !== revision);
    })().finally(() => { pending = null; });
    return pending;
  }

  return { seed, refresh };
}
