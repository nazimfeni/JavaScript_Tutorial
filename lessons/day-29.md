# Day 29: One Place Owns the Truth · দিন ২৯: সত্য থাকবে এক জায়গায়

**2 days to Eid night · ঈদের রাতের ২ দিন বাকি**

<div lang="en">

**Today:** Node.js: building a small HTTP API

</div>

<div lang="bn">

**আজ:** Node.js: ছোট একটা HTTP API বানানো

</div>

## Story · গল্প

<div lang="en">

Two days left. Anis draws nine circles on the whiteboard, one for each counter. Each holds its own list of seats.

"Nine notebooks," he says. "Nine truths."

He draws a tenth circle in the middle and erases the lists from the other nine. Now they hold only questions.

"The counters may *ask*," says Mitu. "Only the middle may *decide*."

Chowdhury Shaheb has been listening at the door. He walks in, stands in front of Anis, and for a long moment looks at the floor. "You told me," he says. "I did not listen."

Anis hands him a marker. "Then help us now, sir. Read me last year's twelve seats. They will be our first test."

</div>

<div lang="bn">

আর দুই দিন। আনিস whiteboard-এ নয়টা গোল আঁকলেন, প্রতিটা কাউন্টারের জন্য একটা। প্রত্যেকের কাছে নিজস্ব সিটের তালিকা।

"নয়টা খাতা," তিনি বললেন। "নয়টা সত্য।"

মাঝখানে দশম একটা গোল আঁকলেন, আর বাকি নয়টা থেকে তালিকাগুলো মুছে দিলেন। এখন তাদের কাছে শুধু প্রশ্ন।

মিতু বলল, "কাউন্টার *জিজ্ঞেস* করতে পারবে। *সিদ্ধান্ত* নেবে শুধু মাঝখানেরটা।"

চৌধুরী সাহেব দরজায় দাঁড়িয়ে শুনছিলেন। ভেতরে এসে আনিসের সামনে দাঁড়ালেন, অনেকক্ষণ মেঝের দিকে তাকিয়ে রইলেন। "তুমি আমাকে বলেছিলে। আমি শুনিনি।"

আনিস তাঁর হাতে একটা মার্কার দিলেন। "তাহলে এবার সাহায্য করেন স্যার। গত বছরের বারোটা সিট পড়ে শোনান। ওগুলোই হবে আমাদের প্রথম test।"

</div>

## Ask and decide · জিজ্ঞাসা আর সিদ্ধান্ত

<div lang="en">

A **server** is a program that waits for requests and sends replies. An **API** is the agreed list of questions it accepts. The method says what you want, and the status code says how it went.

| Request | Meaning | Reply |
| --- | --- | --- |
| `GET /api/seats` | Which seats are sold? | 200 |
| `POST /api/bookings` | Sell this seat | 201 sold, 409 already taken, 400 bad data |

</div>

<div lang="bn">

**Server** হলো এমন একটা program, যে request-এর অপেক্ষায় থাকে আর উত্তর পাঠায়। **API** হলো সে কোন কোন প্রশ্ন নেয় তার ঠিক করা তালিকা। Method বলে আপনি কী চান, status code বলে কী হলো।

| Request | অর্থ | উত্তর |
| --- | --- | --- |
| `GET /api/seats` | কোন কোন সিট বিক্রি হয়েছে? | 200 |
| `POST /api/bookings` | এই সিটটা বিক্রি করো | 201 বিক্রি হলো, 409 আগেই বিক্রি, 400 ভুল data |

</div>

```mermaid
sequenceDiagram
  participant A as Counter 1
  participant S as Server
  participant B as Counter 6
  A->>S: POST /api/bookings C4
  B->>S: POST /api/bookings C4
  S-->>A: 201 Sold
  S-->>B: 409 Already taken
  Note over B: Please choose another seat
```

## A complete tiny server · ছোট কিন্তু পূর্ণ server

<div lang="en">

This example starts a real server, acts as two counters asking at the same moment, prints the replies and shuts down. Save it as `server.mjs` and run `node server.mjs`.

</div>

<div lang="bn">

এই উদাহরণ একটা আসল server চালু করে, দুই কাউন্টার সেজে একই মুহূর্তে জিজ্ঞেস করে, উত্তর ছাপে, তারপর বন্ধ হয়। `server.mjs` নামে save করে `node server.mjs` চালান।

</div>

```js node
import { createServer } from "node:http";
import { once } from "node:events";

const sold = new Map(); // seat -> name. One owner of the truth.

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let text = "";
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 10_000) throw new Error("Too large");
  }
  return JSON.parse(text);
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/seats") {
    return send(res, 200, [...sold.keys()]);
  }
  if (req.method === "POST" && req.url === "/api/bookings") {
    let data;
    try {
      data = await readJson(req);
    } catch {
      return send(res, 400, { error: "Invalid JSON" });
    }
    const { seat, name } = data ?? {};
    if (!/^[A-D][1-9]$/.test(seat) || typeof name !== "string" || !name.trim()) {
      return send(res, 400, { error: "Seat and name are required" });
    }
    if (sold.has(seat)) return send(res, 409, { error: `${seat} is already taken` });
    sold.set(seat, name.trim()); // no await between check and claim
    return send(res, 201, { seat });
  }
  send(res, 404, { error: "Not found" });
});

server.listen(0); // 0 means "any free port"
await once(server, "listening");
const base = `http://localhost:${server.address().port}`;

const book = (seat, name) =>
  fetch(`${base}/api/bookings`, { method: "POST", body: JSON.stringify({ seat, name }) });

const replies = await Promise.all([book("C4", "Rahima"), book("C4", "Nasrin")]);
console.log(replies.map((r) => r.status).sort());
console.log((await book("Z99", "")).status);
console.log(await (await fetch(`${base}/api/seats`)).json());

server.closeAllConnections();
server.close();
```

```output
[ 201, 409 ]
400
[ 'C4' ]
```

<div lang="en">

In real projects you will often use **Express** or **Fastify** for routing and a **database** for storage. Here the seats live in memory, so a restart forgets them. The ideas stay the same: read the request, validate, decide once, reply clearly.

</div>

<div lang="bn">

আসল প্রজেক্টে routing-এর জন্য প্রায়ই **Express** বা **Fastify**, আর তথ্য রাখার জন্য **database** ব্যবহার করবেন। এখানে সিটগুলো memory-তে, তাই restart করলে মুছে যায়। মূল কথাগুলো একই থাকে: request পড়ুন, যাচাই করুন, একবারেই সিদ্ধান্ত নিন, পরিষ্কার উত্তর দিন।

</div>

## Watch out · সাবধান

<div lang="en">

- Forgetting to send a reply leaves the visitor waiting until the request times out.
- Do not send internal error details to the visitor. Log them, and reply with a short, safe message.

</div>

<div lang="bn">

- উত্তর পাঠাতে ভুলে গেলে ব্যবহারকারী অপেক্ষাতেই থাকে, যতক্ষণ না request timeout হয়।
- ভেতরের error-এর খুঁটিনাটি ব্যবহারকারীকে পাঠাবেন না। নিজের log-এ রাখুন, তাকে ছোট, নিরাপদ একটা বার্তা দিন।

</div>

## Mission · মিশন

<div lang="en">

Add `DELETE /api/bookings/C4` to cancel a booking: 204 when it is removed, 404 when that seat was not booked.

</div>

<div lang="bn">

বুকিং বাতিলের জন্য `DELETE /api/bookings/C4` যোগ করুন: বাতিল হলে 204, ওই সিট বুক করা না থাকলে 404।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js norun
// Put this before the final 404 reply.
if (req.method === "DELETE" && req.url.startsWith("/api/bookings/")) {
  const seat = req.url.split("/").at(-1);
  if (!sold.delete(seat)) return send(res, 404, { error: "No such booking" });
  res.writeHead(204); // 204 means success with no body
  return res.end();
}
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why does the server answer 409 and not 500 for a sold seat?

</div>

<div lang="bn">

**১.** বিক্রি হওয়া সিটে server 500 না দিয়ে 409 দেয় কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

500 means the server broke. 409 means the request conflicts with the current state, which is an expected answer.

</div>

<div lang="bn">

500 মানে server ভেঙে গেছে। 409 মানে request-টা বর্তমান অবস্থার সঙ্গে মিলছে না, এটা প্রত্যাশিত উত্তর।

</div>

</details>

<div lang="en">

**2.** Why is there no `await` between `has` and `set`?

</div>

<div lang="bn">

**২.** `has` আর `set`-এর মাঝখানে `await` নেই কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

So that no other request can run between checking and claiming (Day 27).

</div>

<div lang="bn">

যাতে দেখা আর দখলের মাঝখানে অন্য কোনো request চলতে না পারে (দিন ২৭)।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Twelve old seats. Twelve tests. Twelve green lines. Outside, the first Eid passengers are already sitting on their bags. **1 day**, writes Chhaya.

</div>

<div lang="bn">

বারোটা পুরোনো সিট। বারোটা test। বারোটা সবুজ লাইন। বাইরে ঈদের প্রথম যাত্রীরা ব্যাগের ওপর বসে পড়েছে। ছায়া লিখল: **১ দিন**।

</div>

---

[← Day 28 · দিন ২৮](day-28.md) | [All days · সব দিন](../README.md) | [Day 30 · দিন ৩০ →](day-30.md)
