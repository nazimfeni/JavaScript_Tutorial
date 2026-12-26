# Day 10: Ten Minutes for a Report · দিন ১০: দশ মিনিটের রিপোর্ট

**21 days to Eid night · ঈদের রাতের ২১ দিন বাকি**

<div lang="en">

**Today:** `map`, `filter`, `find`, `reduce` and `sort`

</div>

<div lang="bn">

**আজ:** `map`, `filter`, `find`, `reduce` আর `sort`

</div>

## Story · গল্প

<div lang="en">

Mitu writes a loop. Then a second loop. Then a loop inside a loop. Six minutes gone, and the screen is a jungle.

Farida Apa reaches over and deletes all of it.

"Say what you want in one sentence," she says.

"I want... the cabin tickets. Then their prices. Then the sum."

"Then write exactly that sentence."

Mitu types three words: `filter`, `map`, `reduce`. The answer appears. But under it is a number that makes the room go silent. Last Eid night, MV Keya had 400 seats.

It sold **412** tickets.

</div>

<div lang="bn">

মিতু একটা loop লিখল। তারপর আরেকটা। তারপর loop-এর ভেতরে loop। ছয় মিনিট শেষ, স্ক্রিনটা জঙ্গল।

ফরিদা আপা হাত বাড়িয়ে সব মুছে দিলেন।

"কী চাও, এক বাক্যে বলো।"

"চাই... কেবিনের টিকিটগুলো। তারপর সেগুলোর দাম। তারপর যোগফল।"

"তাহলে ঠিক ওই বাক্যটাই লেখো।"

মিতু তিনটা শব্দ লিখল: `filter`, `map`, `reduce`। উত্তর এসে গেল। কিন্তু তার নিচের সংখ্যাটা দেখে ঘর নিস্তব্ধ। গত ঈদের রাতে MV Keya-তে সিট ছিল ৪০০টা।

টিকিট বিক্রি হয়েছিল **৪১২**টা।

</div>

## The assembly line · কারখানার লাইন

<div lang="en">

- `filter` keeps the items that pass a test
- `map` turns each item into something new
- `reduce` folds everything into one result

`filter` and `map` give you a **new** array. The original is untouched.

</div>

<div lang="bn">

- `filter` পরীক্ষায় পাস করা জিনিসগুলো রাখে
- `map` প্রতিটা জিনিসকে নতুন কিছুতে বদলায়
- `reduce` সবকিছু মিলিয়ে একটা ফলাফল বানায়

`filter` আর `map` একটা **নতুন** array দেয়। আসলটা একই থাকে।

</div>

```mermaid
flowchart LR
  A["All tickets"] -->|filter: cabin only| B["Cabin tickets"]
  B -->|map: take the fare| C["1200, 1200"]
  C -->|reduce: add| D["2400"]
```

```js
const tickets = [
  { name: "Rahima", travelClass: "cabin", fare: 1200 },
  { name: "Kamal", travelClass: "deck", fare: 300 },
  { name: "Nasrin", travelClass: "cabin", fare: 1200 },
  { name: "Joy", travelClass: "chair", fare: 500 },
];

const cabinSales = tickets
  .filter((t) => t.travelClass === "cabin")
  .map((t) => t.fare)
  .reduce((sum, fare) => sum + fare, 0);

console.log(cabinSales);
```

```output
2400
```

<div lang="en">

In `reduce`, `sum` is the running total and `0` is where it starts.

</div>

<div lang="bn">

`reduce`-এ `sum` হলো চলমান যোগফল, আর `0` হলো শুরুর মান।

</div>

## Grouping with reduce · reduce দিয়ে ভাগ করা

```js
const sales = [["cabin", 1200], ["deck", 300], ["cabin", 1200]];

const byClass = sales.reduce((totals, [travelClass, fare]) => {
  totals[travelClass] = (totals[travelClass] ?? 0) + fare;
  return totals; // hand the notebook to the next round
}, {});

console.log(byClass);
```

```output
{ cabin: 2400, deck: 300 }
```

## Ask one question · একটা প্রশ্ন করুন

```js
const seats = [
  { id: "A1", sold: true },
  { id: "A2", sold: false },
  { id: "A3", sold: false },
];

console.log(seats.find((s) => !s.sold).id); // first match
console.log(seats.some((s) => !s.sold));    // at least one?
console.log(seats.every((s) => s.sold));    // all?
```

```output
A2
true
false
```

## Sorting · সাজানো

<div lang="en">

Without a rule, `sort` compares items as **text**. Give it a rule: `(a, b) => a - b`. `sort` changes the original. `toSorted` returns a new array.

</div>

<div lang="bn">

নিয়ম না দিলে `sort` সব কিছুকে **লেখা** হিসেবে তুলনা করে। নিয়ম দিন: `(a, b) => a - b`। `sort` আসল array-টাই বদলে দেয়। `toSorted` নতুন array দেয়।

</div>

```js
const fares = [1200, 300, 500];
console.log([...fares].sort());               // text order: wrong
console.log(fares.toSorted((a, b) => a - b)); // number order
console.log(fares);                           // unchanged
```

```output
[ 1200, 300, 500 ]
[ 300, 500, 1200 ]
[ 1200, 300, 500 ]
```

## Watch out · সাবধান

<div lang="en">

- With braces you must write `return`: `map((t) => { t.fare })` gives a list of `undefined`.
- `reduce` without a starting value crashes on an empty array.

</div>

<div lang="bn">

- `{ }` দিলে `return` লিখতেই হবে: `map((t) => { t.fare })` দিলে শুধু `undefined`-এর তালিকা আসে।
- শুরুর মান ছাড়া `reduce` খালি array-তে error দেয়।

</div>

## Mission · মিশন

<div lang="en">

From the array `tickets` above, print the names of everyone who paid 500 or more, in alphabetical order.

</div>

<div lang="bn">

ওপরের `tickets` array থেকে, যারা ৫০০ বা তার বেশি দিয়েছে তাদের নাম বর্ণক্রমে ছাপুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const tickets = [
  { name: "Rahima", fare: 1200 },
  { name: "Kamal", fare: 300 },
  { name: "Nasrin", fare: 1200 },
  { name: "Joy", fare: 500 },
];

console.log(tickets.filter((t) => t.fare >= 500).map((t) => t.name).toSorted());
```

```output
[ 'Joy', 'Nasrin', 'Rahima' ]
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** You have 400 seats and want the first free one. `filter` or `find`?

</div>

<div lang="bn">

**১.** ৪০০ সিটের মধ্যে প্রথম খালিটা চাই। `filter` নাকি `find`?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`find`. It stops at the first match and returns the item itself.

</div>

<div lang="bn">

`find`। প্রথমটা পেলেই থেমে যায়, আর সরাসরি জিনিসটাই ফেরত দেয়।

</div>

</details>

<div lang="en">

**2.** After `map`, can the new array have a different length?

</div>

<div lang="bn">

**২.** `map`-এর পর নতুন array-র দৈর্ঘ্য কি বদলাতে পারে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. `map` always returns one item for each item.

</div>

<div lang="bn">

না। `map` প্রতিটা জিনিসের বদলে ঠিক একটা জিনিস দেয়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Twelve extra tickets. Twelve people with no seat. Mitu remembers the message: *I counted twelve.* Then a woman runs in from the pontoon, screaming a child's name.

</div>

<div lang="bn">

বারোটা বাড়তি টিকিট। বারোজন মানুষের সিট নেই। মিতুর মনে পড়ল সেই লেখা: *আমি গুনেছি বারোটা।* তখনই পন্টুন থেকে একজন মা দৌড়ে এলেন, একটা শিশুর নাম ধরে চিৎকার করতে করতে।

</div>

---

[← Day 9 · দিন ৯](day-09.md) | [All days · সব দিন](../README.md) | [Day 11 · দিন ১১ →](day-11.md)
