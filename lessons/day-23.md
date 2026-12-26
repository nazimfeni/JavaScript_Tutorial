# Day 23: The Promise · দিন ২৩: প্রতিশ্রুতি

**8 days to Eid night · ঈদের রাতের ৮ দিন বাকি**

<div lang="en">

**Today:** Promises: values that arrive later

</div>

<div lang="bn">

**আজ:** Promise: যে মান পরে আসবে

</div>

## Story · গল্প

<div lang="en">

"We will confirm each payment," says the voice on the phone. "Maybe in one second. Maybe in ten. Maybe we will refuse."

At the counter a mother asks, "So do I have a ticket or not?"

Bablu tears a corner from his notebook, writes *3 teas* on it and hands it to her. "This is not tea," he says. "This is my word that tea is coming. Either tea comes, or I come and say sorry. But never nothing."

Mitu stares at the scrap of paper. "Bablu," she says slowly, "that is the best explanation of a Promise I have ever heard."

</div>

<div lang="bn">

ফোনের ওপাশ থেকে বলল, "প্রতিটা payment আমরা নিশ্চিত করব। হয়তো এক সেকেন্ডে। হয়তো দশ। হয়তো না-ও করতে পারি।"

কাউন্টারে এক মা জিজ্ঞেস করলেন, "তাহলে আমার টিকিট হলো, নাকি হলো না?"

বাবলু খাতার কোনা ছিঁড়ে *৩ চা* লিখে তাঁর হাতে দিল। "এটা চা না। এটা আমার কথা যে চা আসছে। হয় চা আসবে, নয় আমি এসে মাফ চাইব। কিন্তু চুপ করে থাকব না।"

মিতু কাগজের টুকরোটার দিকে তাকিয়ে রইল। আস্তে আস্তে বলল, "বাবলু, Promise-এর এর চেয়ে ভালো ব্যাখ্যা আমি জীবনে শুনিনি।"

</div>

## A slip of paper · একটা চিরকুট

<div lang="en">

A **promise** stands for a result that is not ready yet. It starts **pending**. It ends once, as **fulfilled** with a value or **rejected** with an error, and never changes again.

</div>

<div lang="bn">

**Promise** হলো এমন ফলের প্রতীক, যেটা এখনো তৈরি হয়নি। শুরুতে থাকে **pending**। শেষ হয় একবারই: মানসহ **fulfilled**, অথবা error-সহ **rejected**। তারপর আর বদলায় না।

</div>

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> fulfilled: resolve(value)
  pending --> rejected: reject(error)
  fulfilled --> [*]: then
  rejected --> [*]: catch
```

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function pay(name, amount) {
  return wait(50).then(() => {
    if (amount <= 0) throw new Error(`Payment refused for ${name}`);
    return { name, amount, receipt: "R-101" };
  });
}

pay("Rahima", 1220)
  .then((result) => console.log("Paid:", result.receipt))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Next customer"));
```

```output
Paid: R-101
Next customer
```

## Chains · শিকল

<div lang="en">

Each `then` returns a new promise, so steps can follow one another. Whatever you `return` goes to the next step. An error anywhere jumps to the nearest `catch`.

</div>

<div lang="bn">

প্রতিটা `then` নতুন একটা promise দেয়, তাই ধাপের পর ধাপ জোড়া যায়। যা `return` করবেন, সেটা পরের ধাপে যায়। যেকোনো জায়গায় error হলে সোজা কাছের `catch`-এ চলে যায়।

</div>

```js
const step = (label, ok = true) =>
  ok ? Promise.resolve(label) : Promise.reject(new Error(label + " failed"));

step("Hold seat")
  .then((label) => {
    console.log(label);
    return step("Payment", false);
  })
  .then(() => console.log("Print ticket")) // skipped
  .catch((error) => console.log("Release seat because:", error.message));
```

```output
Hold seat
Release seat because: Payment failed
```

## Many at once · একসঙ্গে অনেক

<div lang="en">

| Method | Finishes when |
| --- | --- |
| `Promise.all` | all succeed, or the first one fails |
| `Promise.allSettled` | all are finished, good or bad |
| `Promise.race` | the first one finishes, good or bad |
| `Promise.any` | the first one succeeds |

</div>

<div lang="bn">

| Method | কখন শেষ হয় |
| --- | --- |
| `Promise.all` | সবাই সফল হলে, অথবা প্রথম একজন ব্যর্থ হলে |
| `Promise.allSettled` | সবাই শেষ করলে, ভালো বা খারাপ |
| `Promise.race` | প্রথম যে শেষ করে, ভালো বা খারাপ |
| `Promise.any` | প্রথম যে সফল হয় |

</div>

```js
const counters = [
  Promise.resolve("Counter 1 open"),
  Promise.reject(new Error("Counter 2 offline")),
  Promise.resolve("Counter 3 open"),
];

Promise.allSettled(counters).then((results) => {
  for (const r of results) {
    console.log(r.status, "|", r.value ?? r.reason.message);
  }
});
```

```output
fulfilled | Counter 1 open
rejected | Counter 2 offline
fulfilled | Counter 3 open
```

## Watch out · সাবধান

<div lang="en">

- Forgetting `return` inside `then` breaks the chain. The next step gets `undefined` and does not wait.
- A rejected promise with no `catch` becomes an unhandled rejection. In Node.js it stops the program.

</div>

<div lang="bn">

- `then`-এর ভেতরে `return` ভুলে গেলে শিকল ছিঁড়ে যায়। পরের ধাপ `undefined` পায়, অপেক্ষাও করে না।
- `catch` ছাড়া rejected promise হলো unhandled rejection। Node.js-এ এতে program বন্ধ হয়ে যায়।

</div>

## Mission · মিশন

<div lang="en">

Write `withTimeout(promise, ms)` that rejects with "Too slow" if the promise takes longer than `ms`. Use `Promise.race`.

</div>

<div lang="bn">

`withTimeout(promise, ms)` লিখুন। Promise যদি `ms`-এর বেশি সময় নেয়, তাহলে "Too slow" বলে reject করবে। `Promise.race` ব্যবহার করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

function withTimeout(promise, ms) {
  const timeout = wait(ms).then(() => {
    throw new Error("Too slow");
  });
  return Promise.race([promise, timeout]);
}

withTimeout(wait(20, "Paid"), 200).then(console.log);
withTimeout(wait(200, "Paid"), 50).catch((e) => console.log(e.message));
```

```output
Paid
Too slow
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Can a fulfilled promise later become rejected?

</div>

<div lang="bn">

**১.** Fulfilled promise কি পরে rejected হতে পারে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. A promise settles once and keeps that result.

</div>

<div lang="bn">

না। Promise একবারই নিষ্পত্তি হয়, সেই ফলই থাকে।

</div>

</details>

<div lang="en">

**2.** Loading three independent lists: one after another, or `Promise.all`?

</div>

<div lang="bn">

**২.** তিনটা আলাদা তালিকা load করতে হবে। একটার পর একটা, নাকি `Promise.all`?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`Promise.all`. They wait together, so the total time is that of the slowest one.

</div>

<div lang="bn">

`Promise.all`। সবাই একসঙ্গে অপেক্ষা করে, তাই মোট সময় সবচেয়ে ধীরটার সমান।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The mother gets her slip, then her ticket. But the chains of `then` grow long, and the river is rising. The weather service is about to stop answering.

</div>

<div lang="bn">

মা আগে চিরকুট পেলেন, তারপর টিকিট। কিন্তু `then`-এর শিকল লম্বা হচ্ছে, নদীর পানিও বাড়ছে। আর আবহাওয়া সার্ভিস যেকোনো সময় উত্তর দেওয়া বন্ধ করবে।

</div>

---

[← Day 22 · দিন ২২](day-22.md) | [All days · সব দিন](../README.md) | [Day 24 · দিন ২৪ →](day-24.md)
