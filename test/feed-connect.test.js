import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../lib/feed.js";

function setup(t, options = {}) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const sockets = [], status = [];
  class FakeSocket {
    sent = [];
    closed = 0;
    constructor() { sockets.push(this); }
    send(data) { this.sent.push(JSON.parse(data)); }
    close() { this.closed++; this.onclose(); }
  }
  const stop = connect({ WebSocketImpl: FakeSocket, onStatus: s => status.push(s), ...options });
  t.after(stop);
  return { sockets, status, stop, tick: ms => t.mock.timers.tick(ms) };
}

test("every frame resets the two-minute timeout and silence triggers one retry", t => {
  const { sockets, status, tick, stop } = setup(t);
  const first = sockets[0];
  first.onopen();
  assert.deepEqual(first.sent, [{ method: "subscribeNewToken" }]);
  tick(119999);
  first.onmessage({ data: "heartbeat" });
  tick(119999);
  assert.equal(first.closed, 0);
  tick(1);
  assert.equal(first.closed, 1);
  assert.ok(status.includes("no messages for 120s, reconnecting"));
  first.onclose();
  tick(1000);
  assert.equal(sockets.length, 2);
  sockets[1].onopen();
  stop();
  tick(150000);
  assert.equal(sockets[1].closed, 1);
  assert.equal(sockets.length, 2);
});

test("custom silence threshold, migration opt-in and stop during backoff", t => {
  const { sockets, tick, stop } = setup(t, { migrations: true, staleMs: 50 });
  sockets[0].onopen();
  assert.deepEqual(sockets[0].sent, [{ method: "subscribeNewToken" }, { method: "subscribeMigration" }]);
  tick(50);
  assert.equal(sockets[0].closed, 1);
  stop();
  tick(30000);
  assert.equal(sockets.length, 1);
});

test("failed connections back off to 30s and a successful open resets the delay", t => {
  const { sockets, tick } = setup(t);
  for (const delay of [1, 2, 4, 8, 16, 30, 30, 1]) {
    const count = sockets.length;
    if (count === 8) sockets.at(-1).onopen();
    sockets.at(-1).onclose();
    tick(delay * 1000 - 1);
    assert.equal(sockets.length, count);
    tick(1);
    assert.equal(sockets.length, count + 1);
  }
});

test("a delayed close event cannot interrupt the replacement connection", t => {
  const { sockets, tick } = setup(t, { staleMs: 100 });
  const first = sockets[0];
  first.close = () => { first.closed++; };
  first.onopen();
  tick(100);
  tick(1000);
  assert.equal(sockets.length, 2);
  sockets[1].onopen();
  first.onclose();
  tick(100);
  assert.equal(sockets[1].closed, 1);
  tick(1000);
  assert.equal(sockets.length, 3);
});
