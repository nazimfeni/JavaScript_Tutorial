import test from "node:test";
import assert from "node:assert/strict";
import { SeatStore, seatNumbers } from "./store.mjs";
import { createApp } from "./server.mjs";

const newStore = () => new SeatStore(seatNumbers("ABC", 4));

test("books a free seat", () => {
  const store = newStore();
  assert.deepEqual(store.book("C4", "Rahima"), { status: "booked", seat: "C4" });
  assert.equal(store.free.length, 11);
});

test("never sells the same seat twice, and suggests two others nearby", () => {
  const store = newStore();
  store.book("B2", "Rahima");
  const second = store.book("B2", "Nasrin");
  assert.equal(second.status, "taken");
  assert.deepEqual(second.suggest, ["B1", "B3"]);
});

test("refuses unknown seats and bad names", () => {
  const store = newStore();
  assert.equal(store.book("Z9", "Rahima").status, "invalid");
  assert.equal(store.book("A1", " ").status, "invalid");
  assert.equal(store.book("A1", undefined).status, "invalid");
});

test("the list never reveals names", () => {
  const store = newStore();
  store.book("A1", "Rahima");
  assert.deepEqual(store.list()[0], { id: "A1", sold: true });
  assert.ok(!JSON.stringify(store.list()).includes("Rahima"));
});

test("over HTTP: 20 counters want one seat, exactly one gets it", async (t) => {
  const server = createApp(newStore());
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const url = `http://localhost:${server.address().port}`;
  const book = (body) => fetch(`${url}/api/bookings`, { method: "POST", body });

  const replies = await Promise.all(
    Array.from({ length: 20 }, (_, i) => book(JSON.stringify({ seat: "C4", name: `Counter ${i}` }))),
  );
  const statuses = replies.map((r) => r.status);
  assert.equal(statuses.filter((s) => s === 201).length, 1);
  assert.equal(statuses.filter((s) => s === 409).length, 19);

  assert.equal((await book("{broken")).status, 400);
  assert.equal((await book("null")).status, 400);
  assert.equal((await fetch(`${url}/`)).status, 200);
  assert.equal((await fetch(`${url}/../store.mjs`)).status, 404);
});
