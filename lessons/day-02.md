# Day 2: Undefined Passengers · দিন ২: নামহীন যাত্রী

**29 days to Eid night · ঈদের রাতের ২৯ দিন বাকি**

<div lang="en">

**Today:** Variables with `let` and `const`, and the basic data types

</div>

<div lang="bn">

**আজ:** `let` ও `const` দিয়ে variable, আর মূল data type-গুলো

</div>

## Story · গল্প

<div lang="en">

"How can a launch carry *undefined* passengers?" shouts the harbour master. "Is it ten people or ten thousand?"

Bablu, who sells tea on the pontoon, leans in to look. "In my stall every jar has a label. Sugar. Milk. Tea leaves. A jar with a label and nothing inside is still a jar."

Farida Apa smiles. "Bablu has just explained the bug. Someone made a jar called `passengers` and never put anything in it."

Mitu searches the old code. There it is: a label with an empty jar. And beside it, dozens of jars named `x`, `x2` and `temp`. No wonder nobody can tell what is where.

</div>

<div lang="bn">

"একটা লঞ্চে *undefined* যাত্রী থাকে কী করে?" হারবার মাস্টার চিৎকার করে উঠলেন। "দশজন, নাকি দশ হাজার?"

পন্টুনে চা বিক্রি করে বাবলু। সে উঁকি দিয়ে বলল, "আমার দোকানে প্রতিটা বয়ামে লেবেল লাগানো। চিনি। দুধ। চা-পাতা। লেবেল আছে কিন্তু ভেতরে কিছু নেই, সেটাও তো একটা বয়াম।"

ফরিদা আপা হাসলেন। "বাবলু এইমাত্র bug-টা বুঝিয়ে দিল। কেউ `passengers` নামে একটা বয়াম বানিয়েছে, কিন্তু ভেতরে কিছু রাখেনি।"

মিতু পুরোনো code খুঁজে দেখল। ঠিক তাই, লেবেল লাগানো খালি বয়াম। পাশে আরও অনেক বয়াম, নাম `x`, `x2`, `temp`। কোথায় কী আছে কেউ বুঝবে কী করে!

</div>

## Labels for values · মানের গায়ে লেবেল

<div lang="en">

A **variable** is a name attached to a value. Use `const` when the name will always point to the same value. Use `let` when it will be given a new one. Start with `const`, and switch to `let` only when you need to. You will see `var` in old code. Do not use it in new code. Day 13 shows why.

</div>

<div lang="bn">

**Variable** হলো কোনো মানের গায়ে লাগানো একটা নাম। নামটা সবসময় একই মান দেখালে `const` লিখুন। পরে নতুন মান বসাতে হলে `let` লিখুন। শুরু করুন `const` দিয়ে, দরকার হলে তবেই `let`। পুরোনো code-এ `var` দেখবেন। নতুন code-এ সেটা ব্যবহার করবেন না। কারণটা দিন ১৩-তে দেখব।

</div>

```js
const launchName = "MV Keya"; // never changes
let passengers = 120;         // changes all day

passengers = passengers + 5;  // five more people board
console.log(launchName, passengers);

let crew;                     // a label with an empty jar
console.log(crew);
```

```output
MV Keya 125
undefined
```

## The kinds of values · মানের ধরন

<div lang="en">

| Type | Example | Meaning |
| --- | --- | --- |
| string | `"MV Keya"` | text |
| number | `450`, `12.5` | whole or decimal |
| boolean | `true`, `false` | yes or no |
| undefined | `undefined` | nothing was put here yet |
| null | `null` | empty **on purpose** |
| object | `{ }`, `[ ]` | a group of values (Days 8 and 9) |

Two rarer types also exist: `bigint` for huge whole numbers and `symbol` for unique keys.

</div>

<div lang="bn">

| Type | উদাহরণ | অর্থ |
| --- | --- | --- |
| string | `"MV Keya"` | লেখা |
| number | `450`, `12.5` | পূর্ণ বা দশমিক সংখ্যা |
| boolean | `true`, `false` | হ্যাঁ বা না |
| undefined | `undefined` | এখনো কিছু রাখা হয়নি |
| null | `null` | **ইচ্ছা করে** খালি রাখা |
| object | `{ }`, `[ ]` | অনেক মানের দল (দিন ৮ ও ৯) |

আরও দুটো type আছে, কম লাগে: খুব বড় পূর্ণসংখ্যার জন্য `bigint`, আর অনন্য key-এর জন্য `symbol`।

</div>

```js
console.log(typeof "MV Keya");
console.log(typeof 450);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null); // a famous old mistake in the language
```

```output
string
number
boolean
undefined
object
```

```mermaid
flowchart TD
  Q{"Will this name get<br/>a new value later?"} -->|No| C["const"]
  Q -->|Yes| L["let"]
  Q -->|Not sure| C
```

## Good names · ভালো নাম

<div lang="en">

Use `camelCase`, and say what the value is: `seatsLeft`, not `x2`. For a boolean, ask a question: `isFull`, `hasTicket`.

</div>

<div lang="bn">

`camelCase`-এ লিখুন, আর নামেই বলে দিন ভেতরে কী আছে: `x2` নয়, `seatsLeft`। Boolean হলে প্রশ্নের মতো নাম দিন: `isFull`, `hasTicket`।

</div>

## Watch out · সাবধান

<div lang="en">

- Giving a `const` a new value stops the program: `TypeError: Assignment to constant variable.`
- `"450"` is text and `450` is a number. They look alike and behave differently. Tomorrow this costs real money.

</div>

<div lang="bn">

- `const`-এ নতুন মান বসাতে গেলে program থেমে যায়: `TypeError: Assignment to constant variable.`
- `"450"` হলো লেখা, `450` হলো সংখ্যা। দেখতে একই, আচরণ আলাদা। কালকে এটার জন্য সত্যিকারের টাকা গচ্চা যাবে।

</div>

## Mission · মিশন

<div lang="en">

Replace the bad names. Make variables for a launch's name, its 400 seats, its 275 sold tickets, and whether it is full. Sell 25 more tickets, then print the number sold and the type of `isFull`.

</div>

<div lang="bn">

বাজে নামগুলো বদলান। লঞ্চের নাম, ৪০০ সিট, বিক্রি হওয়া ২৭৫ টিকিট, আর লঞ্চ ভরা কি না, এগুলোর জন্য variable বানান। আরও ২৫টা টিকিট বিক্রি করুন, তারপর মোট বিক্রি আর `isFull`-এর type ছাপুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const launchName = "MV Shurma";
const totalSeats = 400;
let ticketsSold = 275;
const isFull = false;

ticketsSold = ticketsSold + 25;
console.log(launchName, ticketsSold, "of", totalSeats);
console.log(typeof isFull);
```

```output
MV Shurma 300 of 400
boolean
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What is the difference between `undefined` and `null`?

</div>

<div lang="bn">

**১.** `undefined` আর `null`-এর পার্থক্য কী?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`undefined` means no value was given. `null` means a person deliberately wrote "empty".

</div>

<div lang="bn">

`undefined` মানে কোনো মান দেওয়াই হয়নি। `null` মানে কেউ ইচ্ছা করে "খালি" লিখেছে।

</div>

</details>

<div lang="en">

**2.** Which should you reach for first, `let` or `const`?

</div>

<div lang="bn">

**২.** আগে কোনটা লিখবেন, `let` নাকি `const`?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`const`. It protects you from changing something by accident.

</div>

<div lang="bn">

`const`। এতে ভুল করে মান বদলে ফেলার ভয় থাকে না।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The board now says 125 passengers. But at Counter 3 a father is waving his ticket. "Fifty thousand taka? For two seats?"

</div>

<div lang="bn">

বোর্ডে এখন লেখা ১২৫ জন যাত্রী। কিন্তু ৩ নম্বর কাউন্টারে একজন বাবা টিকিট হাতে চিৎকার করছেন, "পঞ্চাশ হাজার টাকা? দুইটা সিটের জন্য?"

</div>

---

[← Day 1 · দিন ১](day-01.md) | [All days · সব দিন](../README.md) | [Day 3 · দিন ৩ →](day-03.md)
