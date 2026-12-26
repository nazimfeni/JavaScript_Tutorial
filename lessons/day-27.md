# Day 27: The Same Second · দিন ২৭: একই সেকেন্ড

**4 days to Eid night · ঈদের রাতের ৪ দিন বাকি**

<div lang="en">

**Today:** Race conditions, locks, debounce and throttle

</div>

<div lang="bn">

**আজ:** Race condition, lock, debounce আর throttle

</div>

## Story · গল্প

<div lang="en">

Seat C4. Again.

Mitu puts the two logs side by side. Counter 1: *C4 is free. Charging the card. Sold.* Counter 6: *C4 is free. Charging the card. Sold.* Both told the truth. Both looked before they sold. They looked in the same second.

The phone rings. An unknown number. A tired, gentle voice.

"You fixed Chhaya's last line," it says. "It sent me a message too. I have waited a year for it."

"Anis bhai?"

"I found this last Eid, at midnight. I needed two days to repair it. They gave me two hours." A breath. "Between the question and the answer, Mitu, there is a gap. People fall into that gap."

</div>

<div lang="bn">

সিট C4। আবার।

মিতু দুইটা log পাশাপাশি রাখল। কাউন্টার ১: *C4 খালি। টাকা কাটছি। বিক্রি।* কাউন্টার ৬: *C4 খালি। টাকা কাটছি। বিক্রি।* দুজনেই সত্যি বলেছে। দুজনেই বেচার আগে দেখে নিয়েছে। শুধু দেখেছে একই সেকেন্ডে।

ফোন বাজল। অচেনা নম্বর। ক্লান্ত, নরম একটা গলা।

"তুমি ছায়ার শেষ লাইনটা ঠিক করেছ। ও আমাকেও একটা বার্তা পাঠিয়েছে। এক বছর ধরে এটার অপেক্ষায় ছিলাম।"

"আনিস ভাই?"

"গত ঈদের মাঝরাতে এটা ধরতে পেরেছিলাম। ঠিক করতে লাগত দুই দিন। দিয়েছিল দুই ঘণ্টা।" একটা নিঃশ্বাস। "প্রশ্ন আর উত্তরের মাঝখানে, মিতু, একটা ফাঁক থাকে। মানুষ সেই ফাঁকে পড়ে যায়।"

</div>

## The gap · ফাঁক

<div lang="en">

A **race condition** happens when the result depends on who arrives first. Here, both counters **check**, both **wait** at an `await`, and both **act** on old information.

</div>

<div lang="bn">

**Race condition** হয় যখন ফলটা নির্ভর করে কে আগে পৌঁছাল তার ওপর। এখানে দুই কাউন্টারই আগে **দেখে**, তারপর `await`-এ **অপেক্ষা করে**, তারপর পুরোনো তথ্যের ওপর **কাজ করে**।

</div>

```mermaid
sequenceDiagram
  participant A as Counter 1
  participant S as Seat C4
  participant B as Counter 6
  A->>S: Is C4 free?
  S-->>A: Yes
  B->>S: Is C4 free?
  S-->>B: Yes
  A->>S: Sell it
  B->>S: Sell it
  Note over S: Sold twice
```

```js
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sold = [];

async function sellBroken(seat, counter) {
  if (sold.some((s) => s.seat === seat)) return `${counter}: too late`;
  await wait(20); // the gap: payment is running
  sold.push({ seat, counter });
  return `${counter}: sold ${seat}`;
}

console.log(await Promise.all([sellBroken("C4", "Counter 1"), sellBroken("C4", "Counter 6")]));
```

```output
[ 'Counter 1: sold C4', 'Counter 6: sold C4' ]
```

## Close the gap · ফাঁক বন্ধ করা

<div lang="en">

**Claim first, then wait.** Check and claim happen together, with no `await` between them, so nobody can slip in. If the payment fails, release the claim.

</div>

<div lang="bn">

**আগে দখল, তারপর অপেক্ষা।** দেখা আর দখল করা একসঙ্গে হয়, মাঝে কোনো `await` নেই, তাই কেউ ঢুকে পড়তে পারে না। Payment ব্যর্থ হলে দখল ছেড়ে দিন।

</div>

```js
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const holds = new Map();

async function sell(seat, counter, pay) {
  if (holds.has(seat)) return `${counter}: ${seat} is taken`;
  holds.set(seat, counter); // no await between check and claim
  try {
    await pay();
    return `${counter}: sold ${seat}`;
  } catch {
    holds.delete(seat);     // let someone else have it
    return `${counter}: payment failed`;
  }
}

const goodCard = () => wait(20);
const badCard = async () => { await wait(20); throw new Error("declined"); };

console.log(await Promise.all([sell("C4", "Counter 1", goodCard), sell("C4", "Counter 6", goodCard)]));
console.log(await sell("D1", "Counter 2", badCard));
console.log(await sell("D1", "Counter 3", goodCard));
```

```output
[ 'Counter 1: sold C4', 'Counter 6: C4 is taken' ]
Counter 2: payment failed
Counter 3: sold D1
```

<div lang="en">

This works while **one** process owns the seats. With several servers, the claim must happen in a shared place, usually a database with a **unique constraint** on trip and seat, or a transaction.

</div>

<div lang="bn">

সিটের দায়িত্ব **একটা** process-এর হাতে থাকলে এটা কাজ করে। একাধিক server থাকলে দখলটা হতে হবে সবার জন্য এক জায়গায়, সাধারণত database-এ ট্রিপ আর সিটের ওপর **unique constraint** দিয়ে, অথবা transaction দিয়ে।

</div>

## Debounce and throttle · Debounce আর throttle

<div lang="en">

A search box should not ask the server on every key. **Debounce** waits until the typing stops. **Throttle** allows one call per time slot, which suits scrolling.

</div>

<div lang="bn">

Search box-এর প্রতিটা অক্ষরে server-কে জিজ্ঞেস করা ঠিক নয়। **Debounce** টাইপ থামা পর্যন্ত অপেক্ষা করে। **Throttle** নির্দিষ্ট সময়ে একবারই চলতে দেয়, scroll-এর জন্য মানানসই।

</div>

```js
function debounce(fn, ms) {
  let timer; // remembered by the closure (Day 13)
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((text) => console.log("Searching:", text), 50);
search("R");
search("Ra");
search("Rahima"); // only this one runs
```

```output
Searching: Rahima
```

## Watch out · সাবধান

<div lang="en">

- Whenever you see *check, `await`, act*, ask: what could have changed during the wait?
- Search replies can arrive out of order. Cancel the old request with `AbortController`, or ignore replies that are not the latest.

</div>

<div lang="bn">

- যখনই দেখবেন *দেখা, `await`, কাজ*, নিজেকে জিজ্ঞেস করুন: অপেক্ষার মধ্যে কী বদলে যেতে পারে?
- Search-এর উত্তর উল্টোপাল্টা ক্রমে আসতে পারে। `AbortController` দিয়ে পুরোনো request বাতিল করুন, অথবা শেষেরটা ছাড়া বাকি উত্তর উপেক্ষা করুন।

</div>

## Mission · মিশন

<div lang="en">

Write `throttle(fn, ms)`: the first call runs at once, and calls during the next `ms` are ignored.

</div>

<div lang="bn">

`throttle(fn, ms)` লিখুন: প্রথম ডাক সঙ্গে সঙ্গে চলবে, পরের `ms` সময়ের মধ্যের ডাকগুলো বাদ যাবে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function throttle(fn, ms) {
  let last = -Infinity;
  return (...args) => {
    const now = Date.now();
    if (now - last < ms) return;
    last = now;
    fn(...args);
  };
}

const report = throttle((n) => console.log("Report", n), 100);
report(1);
report(2); // ignored
setTimeout(() => report(3), 150);
```

```output
Report 1
Report 3
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** JavaScript has one thread. How can a race still happen?

</div>

<div lang="bn">

**১.** JavaScript-এর thread একটাই। তাহলে race হয় কীভাবে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Other code runs during every `await`, so the world can change between two lines.

</div>

<div lang="bn">

প্রতিটা `await`-এর সময় অন্য code চলে, তাই দুই লাইনের মাঝখানে অবস্থা বদলে যেতে পারে।

</div>

</details>

<div lang="en">

**2.** Why release the hold in `catch`?

</div>

<div lang="bn">

**২.** `catch`-এ hold ছেড়ে দিতে হয় কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Otherwise a failed payment would block the seat forever.

</div>

<div lang="bn">

নইলে ব্যর্থ payment-এর কারণে সিটটা চিরদিনের জন্য আটকে থাকত।

</div>

</details>

## To be continued · চলবে

<div lang="en">

"Come back," says Mitu. A long silence. "Four days until Eid night," says Anis. "Have you written the tests?" Mitu looks at Farida Apa. Nobody has written the tests.

</div>

<div lang="bn">

মিতু বলল, "ফিরে আসেন।" লম্বা নীরবতা। আনিস বললেন, "ঈদের রাতের চার দিন বাকি। Test লিখেছ?" মিতু ফরিদা আপার দিকে তাকাল। Test কেউ লেখেনি।

</div>

---

[← Day 26 · দিন ২৬](day-26.md) | [All days · সব দিন](../README.md) | [Day 28 · দিন ২৮ →](day-28.md)
