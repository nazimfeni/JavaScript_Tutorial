# Day 18: Load Shedding · দিন ১৮: লোডশেডিং

**13 days to Eid night · ঈদের রাতের ১৩ দিন বাকি**

<div lang="en">

**Today:** JSON and `localStorage`: making the page remember

</div>

<div lang="bn">

**আজ:** JSON আর `localStorage`: page-কে মনে রাখতে শেখানো

</div>

## Story · গল্প

<div lang="en">

Darkness. Then the generator coughs, and the kiosks wake up.

Empty. Every half-finished booking is gone. A grandfather who had entered eleven family members, letter by letter, looks at a blank form.

"The page lives in the machine's breath," says Farida Apa. "When the breath stops, it forgets."

"Then we should write things down," says Mitu.

"Yes. But a notebook only holds words. You cannot put a living object in a notebook. First you must describe it in words."

</div>

<div lang="bn">

অন্ধকার। তারপর জেনারেটর কেশে উঠল, কিয়স্কগুলো জেগে উঠল।

সব ফাঁকা। আধা-শেষ সব বুকিং উধাও। এক দাদু অক্ষর ধরে ধরে পরিবারের এগারোজনের নাম লিখেছিলেন। তিনি তাকিয়ে আছেন একটা খালি form-এর দিকে।

ফরিদা আপা বললেন, "Page বেঁচে থাকে মেশিনের নিঃশ্বাসে। নিঃশ্বাস থামলে সব ভুলে যায়।"

মিতু বলল, "তাহলে লিখে রাখতে হবে।"

"হ্যাঁ। কিন্তু খাতায় শুধু লেখা থাকে। জীবন্ত object খাতায় রাখা যায় না। আগে সেটাকে লেখায় বদলাতে হবে।"

</div>

## JSON: objects as text · JSON: লেখার রূপে object

<div lang="en">

**JSON** is a text format for data. `JSON.stringify` turns a value into text, and `JSON.parse` turns it back. Keys and strings use double quotes. Functions and `undefined` are dropped.

</div>

<div lang="bn">

**JSON** হলো data লেখার একটা text format। `JSON.stringify` মানকে লেখা বানায়, `JSON.parse` লেখা থেকে মান ফিরিয়ে আনে। Key আর string-এ double quote লাগে। Function আর `undefined` বাদ পড়ে যায়।

</div>

```js
const booking = { name: "Rahima", seats: ["C4", "C5"], note: undefined };

const text = JSON.stringify(booking);
console.log(text);
console.log(typeof text);

const back = JSON.parse(text);
console.log(back.seats[1]);
```

```output
{"name":"Rahima","seats":["C4","C5"]}
string
C5
```

```mermaid
flowchart TD
  A["Object in memory"] -->|JSON.stringify| B["Text"]
  B -->|setItem| C[("localStorage")]
  C -->|getItem| D["Text or null"]
  D -->|JSON.parse| E["Object again"]
```

## localStorage · localStorage

<div lang="en">

`localStorage` keeps text in the browser, even after a restart. `sessionStorage` works the same way but only until the tab closes. Save this file as `draft.html`, open it, type, and reload.

</div>

<div lang="bn">

`localStorage` browser-এর ভেতরে লেখা রেখে দেয়, restart করলেও থাকে। `sessionStorage` একইভাবে চলে, তবে tab বন্ধ করলে মুছে যায়। নিচেরটা `draft.html` নামে save করে খুলুন, কিছু লিখুন, তারপর reload দিন।

</div>

```html norun
<textarea id="names" placeholder="Family members"></textarea>

<script>
  const KEY = "booking-draft";
  const box = document.querySelector("#names");

  function loadDraft() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) ?? { names: "" };
    } catch {
      return { names: "" }; // the saved text was damaged
    }
  }

  box.value = loadDraft().names;

  box.addEventListener("input", () => {
    localStorage.setItem(KEY, JSON.stringify({ names: box.value }));
  });
</script>
```

## Dates become text · তারিখ হয়ে যায় লেখা

<div lang="en">

A `Date` turns into an ISO string inside JSON. It does not turn back by itself. You must rebuild it.

</div>

<div lang="bn">

JSON-এ গেলে `Date` হয়ে যায় একটা ISO string। নিজে থেকে আর Date হয় না। আপনাকেই আবার বানাতে হবে।

</div>

```js
const trip = { launch: "MV Keya", leaves: new Date("2026-03-20T14:00:00Z") };
const saved = JSON.parse(JSON.stringify(trip));

console.log(saved.leaves, typeof saved.leaves);
const leaves = new Date(saved.leaves);
console.log(leaves.toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka" }));
```

```output
2026-03-20T14:00:00.000Z string
20:00:00
```

## Watch out · সাবধান

<div lang="en">

- Saving an object directly stores the useless text `[object Object]`. Stringify first.
- Never keep passwords, tokens or payment details in `localStorage`. Any script on the page can read it.

</div>

<div lang="bn">

- সরাসরি object save করলে জমা হয় অকেজো লেখা `[object Object]`। আগে stringify করুন।
- `localStorage`-এ কখনো password, token বা payment-এর তথ্য রাখবেন না। Page-এর যেকোনো script তা পড়তে পারে।

</div>

## Mission · মিশন

<div lang="en">

Write `safeParse(text, fallback)` that returns the parsed value, or the fallback if the text is damaged or missing.

</div>

<div lang="bn">

`safeParse(text, fallback)` লিখুন। এটা parse করা মান দেবে, আর লেখা নষ্ট হলে বা না থাকলে fallback দেবে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function safeParse(text, fallback) {
  try {
    return JSON.parse(text) ?? fallback;
  } catch {
    return fallback;
  }
}

console.log(safeParse('{"seat":"C4"}', {}));
console.log(safeParse("{broken", "fallback"));
console.log(safeParse(null, "fallback"));
```

```output
{ seat: 'C4' }
fallback
fallback
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What does `getItem` return for a key that was never saved?

</div>

<div lang="bn">

**১.** যে key কখনো save হয়নি, তার জন্য `getItem` কী দেয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`null`.

</div>

<div lang="bn">

`null`।

</div>

</details>

<div lang="en">

**2.** Is `localStorage` shared between two different computers?

</div>

<div lang="bn">

**২.** দুইটা আলাদা কম্পিউটারের মধ্যে কি `localStorage` ভাগ হয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. It belongs to one browser on one device, for one website. Shared data needs a server.

</div>

<div lang="bn">

না। এটা একটা device-এর একটা browser-এ, একটা website-এর জন্য। সবার data এক জায়গায় রাখতে server লাগে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The power fails again at nine. This time the grandfather's list is still there. "It remembered us," he says. While testing the damaged-data case, Mitu finds an old empty `catch` block. In it is a comment by Anis.

</div>

<div lang="bn">

নয়টায় আবার বিদ্যুৎ গেল। এবার দাদুর তালিকা ঠিকই আছে। তিনি বললেন, "আমাদের মনে রেখেছে।" নষ্ট data পরীক্ষা করতে গিয়ে মিতু একটা পুরোনো খালি `catch` block পেল। তাতে আনিসের একটা comment।

</div>

---

[← Day 17 · দিন ১৭](day-17.md) | [All days · সব দিন](../README.md) | [Day 19 · দিন ১৯ →](day-19.md)
