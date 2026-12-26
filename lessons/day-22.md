# Day 22: 2:17 in the Morning · দিন ২২: রাত ২:১৭

**9 days to Eid night · ঈদের রাতের ৯ দিন বাকি**

<div lang="en">

**Today:** The event loop: how one worker handles many jobs

</div>

<div lang="bn">

**আজ:** Event loop: একজন কর্মী কীভাবে অনেক কাজ সামলায়

</div>

## Story · গল্প

<div lang="en">

2:15. Rain on the tin roof. The office is locked from the inside. Mitu sits alone, eyes on the screen.

2:16. No footsteps. No network traffic. Nobody.

2:17. The cursor moves by itself.

**9 days. You stayed. Good. — Chhaya**

Mitu does not scream. She looks at the list of running programs, and there, among the printers and clocks, sits one small job that has been awake for a year. No hand typed those words. Nobody was ever in the room.

It is a **timer**. Someone set an alarm long ago, and the alarm has kept its word.

</div>

<div lang="bn">

২:১৫। টিনের চালে বৃষ্টি। অফিস ভেতর থেকে বন্ধ। মিতু একা, চোখ স্ক্রিনে।

২:১৬। কারও পায়ের শব্দ নেই। নেটওয়ার্কেও কেউ নেই। কেউ না।

২:১৭। Cursor নিজে নিজে নড়ে উঠল।

**৯ দিন। তুমি রয়ে গেছ। ভালো। — ছায়া**

মিতু চিৎকার করল না। চলমান program-এর তালিকা খুলল। প্রিন্টার আর ঘড়ির ভিড়ে একটা ছোট্ট কাজ বসে আছে, এক বছর ধরে জেগে। কোনো হাত ওই কথাগুলো টাইপ করেনি। ঘরে কখনো কেউ ছিলই না।

ওটা একটা **timer**। কেউ বহুদিন আগে একটা অ্যালার্ম দিয়ে গেছে, আর অ্যালার্ম তার কথা রেখেছে।

</div>

## One worker, a waiting line · একজন কর্মী, একটা লাইন

<div lang="en">

JavaScript runs your code on **one thread**: one worker who finishes the current job before touching the next. Slow things such as timers, networks and files are handed to helpers outside. When they finish, your callback joins a queue. The **event loop** passes it to the worker only when the worker is free.

Think of Bablu's stall. He does not stare at the kettle. He puts it on the fire, serves others, and comes back when it whistles.

</div>

<div lang="bn">

JavaScript আপনার code চালায় **একটা thread**-এ: একজন কর্মী, হাতের কাজ শেষ না করে পরেরটা ধরে না। Timer, network, file-এর মতো ধীর কাজ বাইরের সহকারীদের দেওয়া হয়। তাদের কাজ শেষ হলে আপনার callback লাইনে দাঁড়ায়। কর্মী ফাঁকা হলে তবেই **event loop** সেটা তার হাতে দেয়।

বাবলুর দোকানের কথা ভাবুন। সে কেটলির দিকে তাকিয়ে থাকে না। চুলায় বসিয়ে অন্যদের চা দেয়, শিস বাজলে ফিরে আসে।

</div>

```js
console.log("1. Order tea");

setTimeout(() => console.log("4. Tea is ready"), 0);

Promise.resolve().then(() => console.log("3. Urgent note"));

console.log("2. Serve others");
```

```output
1. Order tea
2. Serve others
3. Urgent note
4. Tea is ready
```

<div lang="en">

There are two queues. **Microtasks** (promise callbacks) are all emptied first. Then one **task** (a timer or a click) runs. So even a delay of `0` waits for the current code and every microtask.

</div>

<div lang="bn">

লাইন আসলে দুইটা। **Microtask** (promise-এর callback) সবগুলো আগে শেষ হয়। তারপর একটা **task** (timer বা click) চলে। তাই `0` দেরি দিলেও সেটা চলমান code আর সব microtask-এর জন্য অপেক্ষা করে।

</div>

```mermaid
flowchart LR
  CS["Call stack<br/>running now"] -->|empty?| EL(("Event loop"))
  EL -->|first, all of them| MQ["Microtasks<br/>promises"]
  EL -->|then, one| TQ["Tasks<br/>timers, clicks"]
  MQ --> CS
  TQ --> CS
  W["Helpers<br/>timers, network, files"] --> TQ
  W --> MQ
```

## Timers · Timer

<div lang="en">

`setTimeout` runs once. `setInterval` repeats until you call `clearInterval`. An interval that nobody clears keeps running, and that is how Chhaya stayed awake.

</div>

<div lang="bn">

`setTimeout` একবার চলে। `setInterval` চলতেই থাকে, যতক্ষণ না `clearInterval` ডাকেন। কেউ না থামালে interval থামে না। ছায়াও এভাবেই জেগে ছিল।

</div>

```js
let daysLeft = 3;

const timer = setInterval(() => {
  console.log(daysLeft, "days");
  daysLeft--;
  if (daysLeft === 0) {
    clearInterval(timer);
    console.log("Silence");
  }
}, 100);
```

```output
3 days
2 days
1 days
Silence
```

## Blocking the worker · কর্মীকে আটকে রাখা

<div lang="en">

If one job takes three seconds, no click, timer or drawing can happen for three seconds. The page freezes. Break long work into pieces, or move it to a **Web Worker**.

</div>

<div lang="bn">

একটা কাজ যদি তিন সেকেন্ড নেয়, ওই তিন সেকেন্ডে কোনো click, timer বা আঁকাআঁকি হবে না। Page জমে যাবে। লম্বা কাজ টুকরো করুন, অথবা **Web Worker**-এ পাঠান।

</div>

```js
const start = Date.now();
setTimeout(() => {
  const waited = Date.now() - start;
  console.log("Asked for 10 ms. Waited at least 200?", waited >= 200);
}, 10);

while (Date.now() - start < 200) {} // the worker is busy
console.log("Finished the heavy job");
```

```output
Finished the heavy job
Asked for 10 ms. Waited at least 200? true
```

## Watch out · সাবধান

<div lang="en">

- The delay in `setTimeout` is a **minimum**, not a promise of the exact time.
- Clear intervals when the screen that needs them closes. Otherwise they pile up.

</div>

<div lang="bn">

- `setTimeout`-এর সময়টা **ন্যূনতম**, ঠিক ওই মুহূর্তেই চলবে এমন নিশ্চয়তা নয়।
- যে স্ক্রিনের জন্য interval, সেটা বন্ধ হলে interval-ও বন্ধ করুন। নইলে জমতে থাকবে।

</div>

## Mission · মিশন

<div lang="en">

Without running it, write down the order in which `A` to `E` are printed. Then check.

</div>

<div lang="bn">

না চালিয়ে আগে লিখে ফেলুন `A` থেকে `E` কোন ক্রমে ছাপা হবে। তারপর মিলিয়ে দেখুন।

</div>

```js nocheck
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => {
  console.log("C");
  setTimeout(() => console.log("D"), 0);
});
console.log("E");
```

<details>
<summary>Solution · সমাধান</summary>

<div lang="en">

`A E C B D`. First the normal code: A, E. Then the microtask: C, which queues D. Then the timers in order: B, D.

</div>

<div lang="bn">

`A E C B D`। আগে সাধারণ code: A, E। তারপর microtask: C, যেটা D-কে লাইনে দাঁড় করায়। তারপর ক্রমানুসারে timer: B, D।

</div>

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why does `setTimeout(fn, 0)` not run immediately?

</div>

<div lang="bn">

**১.** `setTimeout(fn, 0)` সঙ্গে সঙ্গে চলে না কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

It waits in the task queue until the current code and all microtasks are finished.

</div>

<div lang="bn">

চলমান code আর সব microtask শেষ না হওয়া পর্যন্ত task queue-তে অপেক্ষা করে।

</div>

</details>

<div lang="en">

**2.** If JavaScript has one thread, how does it wait for many downloads at once?

</div>

<div lang="bn">

**২.** JavaScript-এর thread একটা হলে একসঙ্গে অনেক download-এর জন্য অপেক্ষা করে কীভাবে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The waiting is done outside, by the browser or Node.js. Only the callbacks run on the one thread.

</div>

<div lang="bn">

অপেক্ষাটা করে বাইরের browser বা Node.js। শুধু callback-গুলো ওই এক thread-এ চলে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

So Chhaya is a machine. But a machine that says *"You stayed. Good."* was written by someone who hoped. Before Mitu can look further, the payment company calls. Their reply will come "later".

</div>

<div lang="bn">

তাহলে ছায়া একটা যন্ত্র। কিন্তু যে যন্ত্র বলে *"তুমি রয়ে গেছ। ভালো"*, তাকে লিখেছে এমন কেউ যে আশা করেছিল। মিতু আরও খোঁজার আগেই payment কোম্পানির ফোন এলো। তাদের উত্তর আসবে "পরে"।

</div>

---

[← Day 21 · দিন ২১](day-21.md) | [All days · সব দিন](../README.md) | [Day 23 · দিন ২৩ →](day-23.md)
