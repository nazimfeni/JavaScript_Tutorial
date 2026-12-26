# Day 20: Nine Thousand Lines · দিন ২০: নয় হাজার লাইন

**11 days to Eid night · ঈদের রাতের ১১ দিন বাকি**

<div lang="en">

**Today:** Modules: `import`, `export`, and giving every file one job

</div>

<div lang="bn">

**আজ:** Module: `import`, `export`, আর প্রতিটা file-কে একটা কাজ দেওয়া

</div>

## Story · গল্প

<div lang="en">

They print `main.js` and lay it along the pontoon. It is longer than MV Keya.

Fares sit beside printer code. Storm rules hide inside a login screen. When Mitu moves one line, the lights on the snack counter turn off.

"A ship has walls inside it," says the harbour master, looking down at the paper river. "Compartments. One floods, the others stay dry. This ship has no walls."

They cut all night. Fares here. Seats there. Printing over there. Near line 8,700, Mitu finds an import with no explanation:

`import { watch } from "./chhaya.js";`

</div>

<div lang="bn">

তারা `main.js` ছেপে পন্টুনের ওপর বিছিয়ে দিল। MV Keya-র চেয়েও লম্বা।

ভাড়ার পাশে প্রিন্টারের code। ঝড়ের নিয়ম লুকিয়ে আছে login স্ক্রিনের ভেতরে। মিতু একটা লাইন সরাতেই নাস্তার কাউন্টারের আলো নিভে গেল।

কাগজের নদীটার দিকে তাকিয়ে হারবার মাস্টার বললেন, "জাহাজের ভেতরে দেয়াল থাকে। আলাদা আলাদা খোপ। একটায় পানি ঢুকলে বাকিগুলো শুকনো থাকে। এই জাহাজে কোনো দেয়াল নেই।"

সারারাত কাটাকাটি চলল। ভাড়া এখানে। সিট ওখানে। ছাপা ওদিকে। ৮,৭০০ লাইনের কাছে মিতু একটা import পেল, কোনো ব্যাখ্যা ছাড়া:

`import { watch } from "./chhaya.js";`

</div>

## Export and import · Export আর import

<div lang="en">

A **module** is a file with its own private scope. Nothing leaves unless you `export` it. Nothing enters unless you `import` it.

</div>

<div lang="bn">

**Module** হলো নিজস্ব গোপন scope-সহ একটা file। `export` না করলে কিছু বেরোয় না। `import` না করলে কিছু ঢোকে না।

</div>

```js norun
// fares.js
const SERVICE_CHARGE = 20; // private to this file

export const FARES = { deck: 300, chair: 500, cabin: 1200 };

export function totalFare(travelClass, seats) {
  return (FARES[travelClass] + SERVICE_CHARGE) * seats;
}
```

```js norun
// printer.js
export default function printTicket(name, amount) {
  return `${name}: ${amount} taka`;
}
```

```js norun
// main.js
import printTicket from "./printer.js";         // default export, no braces
import { totalFare, FARES } from "./fares.js";  // named exports, with braces

console.log(printTicket("Rahima", totalFare("cabin", 1)));
console.log(Object.keys(FARES));
```

```mermaid
flowchart TD
  M["main.js"] --> F["fares.js"]
  M --> S["seats.js"]
  M --> P["printer.js"]
  S --> V["validate.js"]
  M -.-> C["chhaya.js ?"]
```

## Where modules run · Module কোথায় চলে

<div lang="en">

- **Browser:** `<script type="module" src="main.js"></script>`. Open the page through a local server. Imports do not work from a double-clicked `file://` page.
- **Node.js:** name the file `.mjs`, or put `"type": "module"` in `package.json`.
- **Older Node.js code** uses CommonJS: `const x = require("x")` and `module.exports`. You will meet it, so learn to recognise it.

</div>

<div lang="bn">

- **Browser:** `<script type="module" src="main.js"></script>`। Page-টা local server দিয়ে খুলুন। Double-click করে খোলা `file://` page-এ import চলে না।
- **Node.js:** file-এর নাম দিন `.mjs`, অথবা `package.json`-এ লিখুন `"type": "module"`।
- **পুরোনো Node.js code**-এ আছে CommonJS: `const x = require("x")` আর `module.exports`। সামনে পড়বে, তাই চিনে রাখুন।

</div>

<div lang="en">

You can also load a module only when it is needed. This is a **dynamic import**, and it returns a promise (Day 23).

</div>

<div lang="bn">

দরকারের সময়ও module আনা যায়। একে বলে **dynamic import**, এটা একটা promise দেয় (দিন ২৩)।

</div>

```js node
const { basename } = await import("node:path");
console.log(basename("/ghat/office/chhaya.js"));
```

```output
chhaya.js
```

## Watch out · সাবধান

<div lang="en">

- In the browser and in Node.js modules, write the full path with its extension: `"./fares.js"`, not `"./fares"`.
- Two files that import each other (a **circular import**) can meet half-loaded values. Move the shared part into a third file.

</div>

<div lang="bn">

- Browser আর Node.js module-এ extension-সহ পুরো পথ লিখুন: `"./fares.js"`, শুধু `"./fares"` নয়।
- দুইটা file একে অন্যকে import করলে (**circular import**) আধা-তৈরি মান পেতে পারে। মিলের অংশটা তৃতীয় একটা file-এ সরান।

</div>

## Mission · মিশন

<div lang="en">

Create a folder with `fares.js`, `printer.js`, `main.js` from above and a `package.json` containing `{ "type": "module" }`. Run `node main.js`. Then add `storm.js`, which exports `isSafe(signal)`, and use it before printing.

</div>

<div lang="bn">

ওপরের `fares.js`, `printer.js`, `main.js` দিয়ে একটা folder বানান, সঙ্গে `{ "type": "module" }` লেখা `package.json`। চালান `node main.js`। তারপর `storm.js` যোগ করুন, যেটা `isSafe(signal)` export করবে, আর টিকিট ছাপার আগে সেটা ব্যবহার করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js norun
// storm.js
export const isSafe = (signal) => signal < 4;

// main.js (add these lines)
import { isSafe } from "./storm.js";

if (isSafe(2)) {
  console.log(printTicket("Rahima", totalFare("cabin", 1))); // Rahima: 1220 taka
} else {
  console.log("Trip cancelled");
}
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** How do you import a default export and a named export?

</div>

<div lang="bn">

**১.** Default export আর named export কীভাবে import করতে হয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Default: `import anyName from "./file.js"`. Named: `import { exactName } from "./file.js"`.

</div>

<div lang="bn">

Default: `import anyName from "./file.js"`। Named: `import { exactName } from "./file.js"`।

</div>

</details>

<div lang="en">

**2.** If two files import the same module, does it run twice?

</div>

<div lang="bn">

**২.** দুইটা file একই module import করলে কি সেটা দুইবার চলে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. It runs once, and both share the same result.

</div>

<div lang="bn">

না। একবারই চলে, দুজনে একই ফল ভাগ করে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Mitu opens `chhaya.js`. It holds one line: *Not yet. First, build something you would let your own mother use.*

</div>

<div lang="bn">

মিতু `chhaya.js` খুলল। ভেতরে এক লাইন: *এখনো না। আগে এমন কিছু বানাও, যেটা নিজের মাকে ব্যবহার করতে দিতে পারবে।*

</div>

---

[← Day 19 · দিন ১৯](day-19.md) | [All days · সব দিন](../README.md) | [Day 21 · দিন ২১ →](day-21.md)
