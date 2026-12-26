# Day 26: Fifty Thousand Names · দিন ২৬: পঞ্চাশ হাজার নাম

**5 days to Eid night · ঈদের রাতের ৫ দিন বাকি**

<div lang="en">

**Today:** `Map`, `Set`, iterators and generators

</div>

<div lang="bn">

**আজ:** `Map`, `Set`, iterator আর generator

</div>

## Story · গল্প

<div lang="en">

Eid bookings open. Fifty thousand names in one morning.

Mitu runs the duplicate check from Day 14 in its simplest form: for every ticket, look through every other ticket. The fan in the computer starts to howl. Ten seconds. A minute. The screen is frozen.

"What is it doing?" asks Chowdhury Shaheb.

"Shaking hands," says Farida Apa. "Every person with every other person. More than a billion handshakes."

She picks up the harbour master's old key board, where every hook has a number. "Do not search. *Look at the hook.*"

</div>

<div lang="bn">

ঈদের বুকিং খুলল। এক সকালে পঞ্চাশ হাজার নাম।

মিতু ডুপ্লিকেট খোঁজার সবচেয়ে সরল code-টা চালাল: প্রতিটা টিকিটের জন্য বাকি সব টিকিট খুঁজে দেখা। কম্পিউটারের ফ্যান গর্জে উঠল। দশ সেকেন্ড। এক মিনিট। স্ক্রিন জমে গেছে।

চৌধুরী সাহেব জিজ্ঞেস করলেন, "কী করছে ওটা?"

ফরিদা আপা বললেন, "হাত মেলাচ্ছে। প্রত্যেকে প্রত্যেকের সঙ্গে। একশো কোটিরও বেশি হ্যান্ডশেক।"

তিনি হারবার মাস্টারের পুরোনো চাবির বোর্ডটা তুলে নিলেন, যার প্রতিটা হুকে নম্বর। "খুঁজো না। *হুকের দিকে তাকাও।*"

</div>

## Set and Map · Set আর Map

<div lang="en">

A **Set** holds unique values. A **Map** holds key and value pairs, and any type can be a key. Checking whether something is inside takes about the same time for ten items or for a million.

</div>

<div lang="bn">

**Set** শুধু আলাদা আলাদা মান রাখে, একই মান দুইবার থাকে না। **Map** রাখে key আর value-র জোড়া, key যেকোনো type-এর হতে পারে। ভেতরে কিছু আছে কি না দেখতে দশটা জিনিসে যত সময়, দশ লাখেও প্রায় তত।

</div>

```js
const seats = ["A1", "B2", "A1", "C3", "B2"];

const seen = new Set();
const duplicates = new Set();
for (const seat of seats) {
  if (seen.has(seat)) duplicates.add(seat);
  seen.add(seat);
}
console.log([...duplicates]);
console.log([...new Set(seats)]); // remove repeats in one line

const byPhone = new Map([["017", "Rahima"], ["018", "Kamal"]]);
byPhone.set("019", "Nasrin");
console.log(byPhone.get("018"), byPhone.size, byPhone.has("015"));
```

```output
[ 'A1', 'B2' ]
[ 'A1', 'B2', 'C3' ]
Kamal 3 false
```

## Counting the steps · ধাপ গোনা

<div lang="en">

**Big O** describes how the work grows with the data. For 50,000 tickets:

</div>

<div lang="bn">

**Big O** বলে দেয় data বাড়লে কাজ কতটা বাড়ে। ৫০,০০০ টিকিটের জন্য:

</div>

```js
const n = 50_000;
console.log("Every pair, O(n²):", ((n * (n - 1)) / 2).toLocaleString("en-US"));
console.log("With a Set, O(n):", n.toLocaleString("en-US"));
```

```output
Every pair, O(n²): 1,249,975,000
With a Set, O(n): 50,000
```

```mermaid
flowchart TD
  Q{"What do you need?"} -->|Order and position| A["Array"]
  Q -->|Is it in there? No repeats| S["Set"]
  Q -->|Look up by key, often changing| M["Map"]
  Q -->|A fixed shape with named fields| O["Object"]
```

## Iterators and generators · Iterator আর generator

<div lang="en">

`for...of` works on anything **iterable**: arrays, strings, Maps, Sets. A **generator** (`function*`) makes your own. `yield` hands over one value and pauses until the next is wanted. So it can describe an endless list without using endless memory.

</div>

<div lang="bn">

`for...of` চলে যেকোনো **iterable**-এ: array, string, Map, Set। **Generator** (`function*`) দিয়ে নিজেরটা বানানো যায়। `yield` একটা মান দিয়ে থেমে যায়, পরেরটা চাইলে আবার চলে। তাই অসীম তালিকাও লেখা যায়, অসীম memory ছাড়াই।

</div>

```js
function* seatNumbers(rows, perRow) {
  for (const row of rows) {
    for (let n = 1; n <= perRow; n++) yield `${row}${n}`;
  }
}
console.log([...seatNumbers("AB", 2)]);

function* tokens() {
  let n = 1;
  while (true) yield `T-${n++}`; // endless, but lazy
}
const machine = tokens();
console.log(machine.next().value, machine.next().value);
console.log(machine.next());
```

```output
[ 'A1', 'A2', 'B1', 'B2' ]
T-1 T-2
{ value: 'T-3', done: false }
```

## Watch out · সাবধান

<div lang="en">

- `map["key"] = value` does not store an entry in a Map. Use `set` and `get`.
- A Set compares objects by reference. Two equal-looking objects are two entries (Day 12).
- `JSON.stringify(map)` gives `{}`. Convert first with `Object.fromEntries(map)`.

</div>

<div lang="bn">

- `map["key"] = value` লিখলে Map-এ জমা হয় না। `set` আর `get` ব্যবহার করুন।
- Set object মেলায় reference দিয়ে। দেখতে এক হলেও দুইটা object মানে দুইটা entry (দিন ১২)।
- `JSON.stringify(map)` দেয় `{}`। আগে `Object.fromEntries(map)` দিয়ে বদলে নিন।

</div>

## Mission · মিশন

<div lang="en">

Two lists: people who booked, and people who boarded. Print who booked but never boarded. Use a Set, not a loop inside a loop.

</div>

<div lang="bn">

দুইটা তালিকা: যারা বুক করেছে, আর যারা লঞ্চে উঠেছে। বুক করেও যারা ওঠেনি, তাদের ছাপুন। Loop-এর ভেতরে loop নয়, Set ব্যবহার করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const booked = ["Rahima", "Kamal", "Nasrin", "Joy"];
const boarded = new Set(["Rahima", "Joy"]);

console.log(booked.filter((name) => !boarded.has(name)));
```

```output
[ 'Kamal', 'Nasrin' ]
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why is `set.has(x)` faster than `array.includes(x)` on big data?

</div>

<div lang="bn">

**১.** বড় data-য় `set.has(x)` কেন `array.includes(x)`-এর চেয়ে দ্রুত?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The array is searched item by item. The Set goes almost straight to the right place.

</div>

<div lang="bn">

Array একটা একটা করে খোঁজে। Set প্রায় সরাসরি ঠিক জায়গায় চলে যায়।

</div>

</details>

<div lang="en">

**2.** What does `yield` do?

</div>

<div lang="bn">

**২.** `yield` কী করে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

It hands out one value and pauses the generator until the next is requested.

</div>

<div lang="bn">

একটা মান দেয়, আর পরেরটা না চাওয়া পর্যন্ত generator থামিয়ে রাখে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The check now finishes before Chowdhury Shaheb can lift his tea. *Duplicates: 0.* Everyone breathes out. Then the number changes, in front of their eyes: *Duplicates: 1.*

</div>

<div lang="bn">

চৌধুরী সাহেব চায়ের কাপ তোলার আগেই এখন কাজ শেষ। *Duplicates: 0.* সবাই হাঁফ ছাড়ল। তারপর চোখের সামনে সংখ্যাটা বদলে গেল: *Duplicates: 1.*

</div>

---

[← Day 25 · দিন ২৫](day-25.md) | [All days · সব দিন](../README.md) | [Day 27 · দিন ২৭ →](day-27.md)
