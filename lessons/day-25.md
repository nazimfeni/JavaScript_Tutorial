# Day 25: The Class Called Chhaya · দিন ২৫: ছায়া নামের class

**6 days to Eid night · ঈদের রাতের ৬ দিন বাকি**

<div lang="en">

**Today:** `this`, prototypes, classes, inheritance and private fields

</div>

<div lang="bn">

**আজ:** `this`, prototype, class, inheritance আর private field

</div>

## Story · গল্প

<div lang="en">

The file is beautiful. That is the first surprise.

Clean names. Short methods. A comment above each one, explaining *why*. And at the top:

`class Chhaya extends Watcher // for whoever comes after me. — Anis`

"He did not haunt us," Mitu whispers. "He left us a guard."

She reads on. Each night at 2:17, when the ghat is quietest, Chhaya compares the seats with the tickets. If the count is wrong, it speaks. It has been speaking for a year, to an empty room.

But one line is broken, and the most important warning has never been sent. It says: *Cannot read properties of undefined.* Chhaya has forgotten who it is.

</div>

<div lang="bn">

File-টা সুন্দর। প্রথম চমক সেটাই।

পরিষ্কার নাম। ছোট ছোট method। প্রতিটার ওপরে comment, *কেন* করা হয়েছে তা লেখা। আর একদম ওপরে:

`class Chhaya extends Watcher // for whoever comes after me. — Anis`

মিতু ফিসফিস করে বলল, "উনি আমাদের ভয় দেখাননি। একজন পাহারাদার রেখে গেছেন।"

সে পড়তে থাকল। প্রতি রাতে ২:১৭-তে, ঘাট যখন সবচেয়ে শান্ত, ছায়া সিট আর টিকিট মেলায়। হিসাব না মিললে কথা বলে। এক বছর ধরে কথা বলে যাচ্ছে, খালি একটা ঘরে।

কিন্তু একটা লাইন ভাঙা, আর সবচেয়ে জরুরি সতর্কবার্তাটা কোনোদিন যায়নি। সেখানে লেখা: *Cannot read properties of undefined.* ছায়া ভুলে গেছে সে কে।

</div>

## A blueprint · নকশা

<div lang="en">

A **class** is a blueprint and an **instance** is a ship built from it. `constructor` runs on `new`. A field that starts with `#` is truly private. `extends` builds on another class, and `super` calls it.

</div>

<div lang="bn">

**Class** হলো নকশা, আর **instance** হলো সেই নকশায় বানানো জাহাজ। `new` লিখলে `constructor` চলে। `#` দিয়ে শুরু field সত্যিই private। `extends` অন্য class-এর ওপর গড়ে, আর `super` সেটাকে ডাকে।

</div>

```js
class Launch {
  #sold = 0; // private

  constructor(name, capacity) {
    this.name = name;
    this.capacity = capacity;
  }
  get seatsLeft() {
    return this.capacity - this.#sold;
  }
  sell(count = 1) {
    if (count > this.seatsLeft) throw new Error(`${this.name} is full`);
    this.#sold += count;
    return this; // allows chaining
  }
  describe() {
    return `${this.name}: ${this.seatsLeft} left`;
  }
}

class CabinLaunch extends Launch {
  constructor(name, capacity, cabins) {
    super(name, capacity);
    this.cabins = cabins;
  }
  describe() {
    return `${super.describe()}, ${this.cabins} cabins`;
  }
}

const keya = new CabinLaunch("MV Keya", 400, 20);
console.log(keya.sell(2).sell().describe());
console.log(keya instanceof Launch);
```

```output
MV Keya: 397 left, 20 cabins
true
```

## Under the hood: prototypes · ভেতরের কথা: prototype

<div lang="en">

Methods are not copied into every ship. Each object has a hidden link to a **prototype**. When a property is missing, JavaScript follows that link upwards until it finds it or reaches `null`. Classes are a clean way of writing this.

</div>

<div lang="bn">

Method প্রতিটা জাহাজে আলাদা করে copy হয় না। প্রতিটা object-এর একটা লুকানো সংযোগ থাকে তার **prototype**-এর সঙ্গে। কোনো property না পেলে JavaScript সেই সংযোগ ধরে ওপরে উঠতে থাকে, যতক্ষণ না পায় বা `null`-এ পৌঁছায়। Class হলো এটা লেখার পরিষ্কার উপায়।

</div>

```mermaid
flowchart LR
  K["keya<br/>name, capacity, cabins"] --> CP["CabinLaunch.prototype<br/>describe"]
  CP --> LP["Launch.prototype<br/>sell, seatsLeft, describe"]
  LP --> OP["Object.prototype<br/>toString"]
  OP --> N["null"]
```

```js
class Launch { describe() { return "a launch"; } }
const a = new Launch();
const b = new Launch();

console.log(a.describe === b.describe); // one shared method
console.log(Object.getPrototypeOf(a) === Launch.prototype);
console.log(Object.hasOwn(a, "describe"));
```

```output
true
true
false
```

## Who is `this`? · `this` কে?

<div lang="en">

`this` is decided by **how a function is called**, not by where it was written. Hand a method to someone else and the link is lost. An arrow function has no `this` of its own. It uses the one around it.

</div>

<div lang="bn">

`this` কে হবে, তা ঠিক হয় function **কীভাবে ডাকা হচ্ছে** তা দেখে, কোথায় লেখা তা দেখে নয়। Method-টা অন্যের হাতে তুলে দিলে সংযোগ হারিয়ে যায়। Arrow function-এর নিজের `this` নেই, আশপাশেরটাই ব্যবহার করে।

</div>

```js
class Chhaya {
  constructor() { this.message = "The count is wrong"; }
  warn() { return this.message; }
}
const chhaya = new Chhaya();

const lost = chhaya.warn; // the method without its owner
try {
  lost();
} catch (error) {
  console.log(error.message);
}

const fixed = () => chhaya.warn();     // keep the owner
const bound = chhaya.warn.bind(chhaya); // or tie it on
console.log(fixed(), "|", bound());
```

```output
Cannot read properties of undefined (reading 'message')
The count is wrong | The count is wrong
```

## Watch out · সাবধান

<div lang="en">

- `setInterval(chhaya.warn, 1000)` loses `this`. Write `setInterval(() => chhaya.warn(), 1000)`.
- Do not build tall family trees of classes. If "is a" sounds wrong, put one object inside another instead (**composition**).

</div>

<div lang="bn">

- `setInterval(chhaya.warn, 1000)` লিখলে `this` হারায়। লিখুন `setInterval(() => chhaya.warn(), 1000)`।
- Class-এর লম্বা বংশলতিকা বানাবেন না। "এটা কি ওটারই একটা ধরন?" প্রশ্নের উত্তর না হলে, এক object-এর ভেতরে আরেকটা রাখুন (**composition**)।

</div>

## Mission · মিশন

<div lang="en">

Build `class Counter` with a private `#count`, methods `add()` and `reset()`, and a getter `value`. Then pass `add` to `setTimeout` safely.

</div>

<div lang="bn">

`class Counter` বানান: private `#count`, `add()` আর `reset()` method, আর `value` নামে getter। তারপর `add`-কে নিরাপদে `setTimeout`-এ দিন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
class Counter {
  #count = 0;
  get value() { return this.#count; }
  add() { this.#count++; }
  reset() { this.#count = 0; }
}

const tickets = new Counter();
tickets.add();
setTimeout(() => {
  tickets.add();
  console.log(tickets.value);
}, 10);
```

```output
2
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What decides the value of `this` in a normal function?

</div>

<div lang="bn">

**১.** সাধারণ function-এ `this`-এর মান কীসে ঠিক হয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The way it is called: what stands before the dot.

</div>

<div lang="bn">

কীভাবে ডাকা হচ্ছে তাতে: ডটের আগে কে আছে।

</div>

</details>

<div lang="en">

**2.** Where does JavaScript look when an object does not have a method?

</div>

<div lang="bn">

**২.** Object-এ কোনো method না থাকলে JavaScript কোথায় খোঁজে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

In its prototype, then in that object's prototype, up to `null`.

</div>

<div lang="bn">

তার prototype-এ, তারপর তার prototype-এ, এভাবে `null` পর্যন্ত।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Mitu fixes one line. Chhaya remembers itself, and the warning that waited a year is printed at last: **The same seat. The same second. Two counters. I could not stop it alone.**

</div>

<div lang="bn">

মিতু একটা লাইন ঠিক করল। ছায়ার মনে পড়ল সে কে, আর এক বছর ধরে আটকে থাকা সতর্কবার্তাটা অবশেষে ছাপা হলো: **একই সিট। একই সেকেন্ড। দুই কাউন্টার। আমি একা থামাতে পারিনি।**

</div>

---

[← Day 24 · দিন ২৪](day-24.md) | [All days · সব দিন](../README.md) | [Day 26 · দিন ২৬ →](day-26.md)
