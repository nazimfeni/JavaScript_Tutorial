# Day 4: Storm Signal · দিন ৪: ঝড়ের সংকেত

**27 days to Eid night · ঈদের রাতের ২৭ দিন বাকি**

<div lang="en">

**Today:** Making decisions with `if`, `else`, `switch`, the ternary, and `??`

</div>

<div lang="bn">

**আজ:** `if`, `else`, `switch`, ternary আর `??` দিয়ে সিদ্ধান্ত নেওয়া

</div>

## Story · গল্প

<div lang="en">

The sky over the Buriganga turns the colour of iron. The radio says signal 4. On the board, in bright green: **MV Keya: DEPARTING.**

"Stop that launch!" The harbour master runs along the pontoon.

Mitu opens the code. The board prints DEPARTING at eight o'clock. Always. It never looks at the signal. It never asks a question.

"A program that cannot ask questions," says Farida Apa, "will send people into a storm with a smile. Teach it to ask."

There are eleven minutes until eight.

</div>

<div lang="bn">

বুড়িগঙ্গার ওপর আকাশের রং লোহার মতো হয়ে গেল। রেডিও বলছে ৪ নম্বর সংকেত। অথচ বোর্ডে উজ্জ্বল সবুজে লেখা: **MV Keya: DEPARTING.**

"লঞ্চ থামাও!" হারবার মাস্টার পন্টুন ধরে দৌড়াচ্ছেন।

মিতু code খুলল। আটটা বাজলেই বোর্ড DEPARTING ছাপে। সবসময়। সংকেতের দিকে তাকায় না। কোনো প্রশ্নও করে না।

ফরিদা আপা বললেন, "যে program প্রশ্ন করতে জানে না, সে হাসিমুখে মানুষকে ঝড়ের মধ্যে পাঠিয়ে দেবে। ওকে প্রশ্ন করতে শেখাও।"

আটটা বাজতে এগারো মিনিট বাকি।

</div>

## Ask a question · প্রশ্ন করুন

<div lang="en">

`if` runs a block only when its condition is true. `else if` asks the next question. `else` catches everything left. The first match wins, so put the most serious case first. (The signal rules here belong to our story, not to real river rules.)

</div>

<div lang="bn">

শর্ত সত্য হলে তবেই `if`-এর block চলে। `else if` পরের প্রশ্নটা করে। `else` বাকি সব ধরে। যেটা আগে মেলে সেটাই চলে, তাই সবচেয়ে গুরুতর শর্ত আগে লিখুন। (এখানকার সংকেতের নিয়ম আমাদের গল্পের, আসল নৌ-নিয়ম নয়।)

</div>

```js
const signal = 4;

if (signal >= 4) {
  console.log("CANCELLED. Stay on shore.");
} else if (signal === 3) {
  console.log("DELAYED. Wait for news.");
} else {
  console.log("DEPARTING.");
}
```

```output
CANCELLED. Stay on shore.
```

```mermaid
flowchart TD
  S["Read the signal"] --> A{"signal >= 4 ?"}
  A -->|Yes| X["CANCELLED"]
  A -->|No| B{"signal === 3 ?"}
  B -->|Yes| Y["DELAYED"]
  B -->|No| Z["DEPARTING"]
```

## Truthy and falsy · সত্যের মতো, মিথ্যার মতো

<div lang="en">

A condition does not have to be a boolean. These values count as false: `false`, `0`, `""`, `null`, `undefined`, `NaN` (and `-0` and `0n`). Everything else counts as true, even `"0"` and an empty list `[]`.

</div>

<div lang="bn">

শর্ত যে boolean-ই হতে হবে, তা নয়। এই মানগুলো মিথ্যা হিসেবে ধরা হয়: `false`, `0`, `""`, `null`, `undefined`, `NaN` (আর `-0` ও `0n`)। বাকি সব সত্য, এমনকি `"0"` আর খালি তালিকা `[]`-ও।

</div>

## Short forms · ছোট করে লেখা

<div lang="en">

The **ternary** `condition ? a : b` chooses between two values. `??` gives a fallback only for `null` or `undefined`. `||` gives a fallback for *any* falsy value, including a real `0`.

</div>

<div lang="bn">

**Ternary** `condition ? a : b` দুইটা মানের একটা বেছে নেয়। `??` বিকল্প মান দেয় শুধু `null` বা `undefined` হলে। `||` বিকল্প দেয় *যেকোনো* falsy মানে, এমনকি আসল `0` হলেও।

</div>

```js
const seatsLeft = 0;

console.log(seatsLeft > 0 ? "OPEN" : "SOLD OUT");
console.log(seatsLeft || "unknown"); // wrong: 0 is a real answer
console.log(seatsLeft ?? "unknown"); // right
```

```output
SOLD OUT
unknown
0
```

## Many fixed choices · অনেকগুলো নির্দিষ্ট বিকল্প

```js
const deck = "cabin";

switch (deck) {
  case "deck":
    console.log(300);
    break;
  case "chair":
    console.log(500);
    break;
  case "cabin":
    console.log(1200);
    break;
  default:
    console.log("Unknown class");
}
```

```output
1200
```

## Watch out · সাবধান

<div lang="en">

- `if (signal = 4)` *assigns* 4 and is always true. Compare with `===`.
- Without `break`, a `switch` falls through and runs the next case as well.

</div>

<div lang="bn">

- `if (signal = 4)` তুলনা করে না, ৪ *বসিয়ে* দেয়, তাই সবসময় সত্য। তুলনা করুন `===` দিয়ে।
- `break` না দিলে `switch` থামে না, পরের case-ও চালিয়ে দেয়।

</div>

## Mission · মিশন

<div lang="en">

Fare rules: under 5 years old is free, ages 5 to 11 pay half, 60 and over pay 80%, everyone else pays full. The base fare is 500. Print the fare for age 67.

</div>

<div lang="bn">

ভাড়ার নিয়ম: ৫ বছরের নিচে ফ্রি, ৫ থেকে ১১ অর্ধেক, ৬০ বা তার বেশি হলে ৮০%, বাকি সবাই পুরো। মূল ভাড়া ৫০০। ৬৭ বছর বয়সীর ভাড়া ছাপুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const age = 67;
const baseFare = 500;
let fare;

if (age < 5) {
  fare = 0;
} else if (age < 12) {
  fare = baseFare / 2;
} else if (age >= 60) {
  fare = baseFare * 0.8;
} else {
  fare = baseFare;
}
console.log(fare);
```

```output
400
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Does `if ("0")` run its block?

</div>

<div lang="bn">

**১.** `if ("0")` কি তার block চালাবে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Yes. `"0"` is a non-empty string, so it is truthy.

</div>

<div lang="bn">

হ্যাঁ। `"0"` খালি নয় এমন string, তাই truthy।

</div>

</details>

<div lang="en">

**2.** When is `??` better than `||`?

</div>

<div lang="bn">

**২.** কখন `||`-এর চেয়ে `??` ভালো?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

When `0`, `""` or `false` is a valid answer that you want to keep.

</div>

<div lang="bn">

যখন `0`, `""` বা `false` একটা আসল উত্তর, আর সেটা রাখতে চান।

</div>

</details>

## To be continued · চলবে

<div lang="en">

At 7:58 the board turns red: CANCELLED. At 8:05 the storm hits the empty river. Nobody claps. The harbour master only puts a hand on Mitu's shoulder.

</div>

<div lang="bn">

৭:৫৮-তে বোর্ড লাল হলো: CANCELLED। ৮:০৫-এ খালি নদীর ওপর ঝড় আছড়ে পড়ল। কেউ হাততালি দিল না। হারবার মাস্টার শুধু মিতুর কাঁধে একবার হাত রাখলেন।

</div>

---

[← Day 3 · দিন ৩](day-03.md) | [All days · সব দিন](../README.md) | [Day 5 · দিন ৫ →](day-05.md)
