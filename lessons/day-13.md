# Day 13: Who Touched the Fare? · দিন ১৩: ভাড়ায় হাত দিল কে?

**18 days to Eid night · ঈদের রাতের ১৮ দিন বাকি**

<div lang="en">

**Today:** Scope, hoisting, and closures

</div>

<div lang="bn">

**আজ:** Scope, hoisting আর closure

</div>

## Story · গল্প

<div lang="en">

On Monday the cabin fare was 1200. On Tuesday it is 1. Nobody admits anything.

Mitu searches the code for `fare`. It is a single global variable, open to every file, every function, every clerk's little script. Two hundred and six places can change it.

"Our cash box sits in the middle of the ghat with the lid open," says Farida Apa, "and we ask who took the money."

"So we lock the box?"

"Better. We put it inside a room with one window. People can ask at the window. Nobody walks in."

</div>

<div lang="bn">

সোমবার কেবিনের ভাড়া ছিল ১২০০। মঙ্গলবার সেটা ১। কেউ কিছু স্বীকার করছে না।

মিতু code-এ `fare` খুঁজল। ওটা একটা মাত্র global variable, সব file, সব function, সব কেরানির ছোটখাটো script-এর জন্য খোলা। দুইশো ছয় জায়গা থেকে সেটা বদলানো যায়।

ফরিদা আপা বললেন, "আমাদের ক্যাশবাক্স ঘাটের মাঝখানে ঢাকনা খুলে রাখা, আর আমরা জিজ্ঞেস করছি টাকা কে নিল।"

"তাহলে বাক্সে তালা দেব?"

"তার চেয়ে ভালো। একটা ঘরের ভেতরে রাখব, একটা মাত্র জানালা। জানালায় এসে চাইতে পারবে। ভেতরে কেউ ঢুকবে না।"

</div>

## Rooms and windows · ঘর আর জানালা

<div lang="en">

**Scope** is the area where a name can be seen. `let` and `const` live inside the nearest `{ }`. Code inside can look out. Code outside cannot look in.

</div>

<div lang="bn">

**Scope** হলো যে এলাকার মধ্যে একটা নাম দেখা যায়। `let` আর `const` সবচেয়ে কাছের `{ }`-এর ভেতরে থাকে। ভেতরের code বাইরে তাকাতে পারে। বাইরের code ভেতরে তাকাতে পারে না।

</div>

```js
const company = "Padma"; // the whole yard

function office() {
  const safe = "1200 taka"; // this room only
  if (true) {
    const note = "inner room";
    console.log(company, safe, note);
  }
  console.log(typeof note); // the inner room is closed
}
office();
console.log(typeof safe);
```

```output
Padma 1200 taka inner room
undefined
undefined
```

```mermaid
flowchart TD
  subgraph G["Global: company"]
    subgraph F["office(): safe"]
      B["if block: note<br/>can see note, safe and company"]
    end
  end
```

## Hoisting, and why not var · Hoisting, আর var নয় কেন

<div lang="en">

Before running, the engine registers all declarations. This is called **hoisting**. A function declaration can be used above its own line. A `let` or `const` exists but cannot be touched until its line, so you get a clear error. A `var` silently gives `undefined`, and it also ignores blocks.

</div>

<div lang="bn">

চালানোর আগে engine সব declaration টুকে রাখে। একে বলে **hoisting**। Function declaration তার নিজের লাইনের ওপরেও ব্যবহার করা যায়। `let` বা `const` তার লাইন আসার আগে ছোঁয়া যায় না, ছুঁলে পরিষ্কার error আসে। `var` চুপচাপ `undefined` দেয়, আর block-এর সীমানাও মানে না।

</div>

```js
console.log(add(2, 3)); // works
function add(a, b) { return a + b; }

console.log(oldStyle);  // no error, just a silent undefined
var oldStyle = 10;

try {
  console.log(fare);
} catch (error) {
  console.log(error.message);
}
let fare = 500;

for (var i = 0; i < 3; i++) {}
console.log("i leaked out:", i);
```

```output
5
undefined
Cannot access 'fare' before initialization
i leaked out: 3
```

## Closures · Closure

<div lang="en">

A function remembers the room where it was created, even after that room's work is done. That memory is a **closure**. It gives us private data.

</div>

<div lang="bn">

একটা function যে ঘরে জন্মেছে, সেই ঘরটা মনে রাখে, ঘরের কাজ শেষ হয়ে যাওয়ার পরেও। এই মনে রাখাটাই **closure**। এভাবে আমরা গোপন data পাই।

</div>

```js
function createFareBox(startFare) {
  let fare = startFare; // private: no one outside can touch it
  const history = [];

  return {
    get: () => fare,
    set(newFare, who) {
      if (newFare < 100) return `Refused: ${newFare} by ${who}`;
      history.push(`${who}: ${fare} -> ${newFare}`);
      fare = newFare;
      return "Saved";
    },
    log: () => [...history],
  };
}

const cabin = createFareBox(1200);
console.log(cabin.set(1, "Counter 3"));
console.log(cabin.set(1300, "Farida"));
console.log(cabin.get(), cabin.fare);
console.log(cabin.log());
```

```output
Refused: 1 by Counter 3
Saved
1300 undefined
[ 'Farida: 1200 -> 1300' ]
```

## Watch out · সাবধান

<div lang="en">

- An inner variable with the same name hides the outer one (**shadowing**). Choose different names.
- Assigning to a name you never declared can create a global by accident. Modules and `"use strict"` turn that into an error.

</div>

<div lang="bn">

- ভেতরে একই নামের variable বানালে বাইরেরটা ঢাকা পড়ে (**shadowing**)। আলাদা নাম দিন।
- Declare না করা নামে মান বসালে ভুল করে global তৈরি হতে পারে। Module আর `"use strict"` সেটাকে error বানিয়ে দেয়।

</div>

## Mission · মিশন

<div lang="en">

Write `createTokenMachine(prefix)`. It returns a function that gives `A-001`, `A-002`, and so on. Two machines must not affect each other.

</div>

<div lang="bn">

`createTokenMachine(prefix)` লিখুন। এটা এমন একটা function দেবে যা `A-001`, `A-002` এভাবে টোকেন দেয়। দুইটা মেশিন যেন একে অন্যকে প্রভাবিত না করে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function createTokenMachine(prefix) {
  let count = 0;
  return () => {
    count++;
    return `${prefix}-${String(count).padStart(3, "0")}`;
  };
}

const counterA = createTokenMachine("A");
const counterB = createTokenMachine("B");
console.log(counterA(), counterA(), counterB());
```

```output
A-001 A-002 B-001
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why can nobody outside change `fare` directly in `createFareBox`?

</div>

<div lang="bn">

**১.** `createFareBox`-এর বাইরে থেকে কেউ সরাসরি `fare` বদলাতে পারে না কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`fare` lives in the function's scope. Only the returned functions, through their closure, can reach it.

</div>

<div lang="bn">

`fare` function-এর scope-এর ভেতরে থাকে। শুধু ফেরত দেওয়া function-গুলো closure দিয়ে তার নাগাল পায়।

</div>

</details>

<div lang="en">

**2.** Do two token machines share one `count`?

</div>

<div lang="bn">

**২.** দুইটা টোকেন মেশিন কি একই `count` ভাগ করে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. Each call creates a new room with its own `count`.

</div>

<div lang="bn">

না। প্রতিবার ডাকলে নিজস্ব `count`সহ নতুন একটা ঘর তৈরি হয়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The log catches it by noon: an old script on Counter 3 was writing a *seat number* into the fare. Not a thief. Just an open box. Mitu writes on the wall: *Chhaya is not attacking. Chhaya is pointing.*

</div>

<div lang="bn">

দুপুরের মধ্যেই log-এ ধরা পড়ল: ৩ নম্বর কাউন্টারের একটা পুরোনো script ভাড়ার ঘরে *সিট নম্বর* লিখে দিচ্ছিল। চোর নয়, শুধু একটা খোলা বাক্স। মিতু দেয়ালে লিখল: *ছায়া আক্রমণ করছে না। ছায়া আঙুল দিয়ে দেখাচ্ছে।*

</div>

---

[← Day 12 · দিন ১২](day-12.md) | [All days · সব দিন](../README.md) | [Day 14 · দিন ১৪ →](day-14.md)
