# Day 28: The Passenger Named Script · দিন ২৮: যে যাত্রীর নাম script

**3 days to Eid night · ঈদের রাতের ৩ দিন বাকি**

<div lang="en">

**Today:** Security basics and automated tests

</div>

<div lang="bn">

**আজ:** নিরাপত্তার মূল কথা আর automated test

</div>

## Story · গল্প

<div lang="en">

At noon the big screen above the ghat turns pink. Flying hearts. Loud music. Nine thousand people look up.

A schoolboy in the queue has gone very red.

"What did you do?" asks Farida Apa. She is not angry.

"I typed code in the name box," he whispers. "I did not think it would work."

He meant only hearts. The next person might mean card numbers.

At four o'clock a man with a small bag steps off the ferry and stands at the door of the office he left a year ago. Anis looks at the pink screen. "Good," he says. "Now you will believe me about tests."

</div>

<div lang="bn">

দুপুরে ঘাটের ওপরের বড় স্ক্রিনটা গোলাপি হয়ে গেল। উড়ন্ত হার্ট। জোরে গান। নয় হাজার মানুষ ওপরে তাকাল।

লাইনে দাঁড়ানো এক স্কুলছাত্রের মুখ লাল।

ফরিদা আপা জিজ্ঞেস করলেন, "কী করেছ?" গলায় রাগ নেই।

ছেলেটা ফিসফিস করে বলল, "নামের ঘরে code লিখেছিলাম। কাজ করবে ভাবিনি।"

সে শুধু হার্ট চেয়েছিল। পরের জন হয়তো কার্ডের নম্বর চাইবে।

বিকেল চারটায় ছোট একটা ব্যাগ হাতে একজন মানুষ খেয়া থেকে নেমে সেই অফিসের দরজায় দাঁড়ালেন, যেটা এক বছর আগে ছেড়ে গিয়েছিলেন। আনিস গোলাপি স্ক্রিনটা দেখলেন। "ভালো। এবার test নিয়ে আমার কথা বিশ্বাস করবে।"

</div>

## Text is not code · লেখা মানে code নয়

<div lang="en">

**Cross-site scripting (XSS)** is when a visitor's text is treated as part of the page. `innerHTML` reads text as HTML. `textContent` shows it as plain letters. Press **Run** and compare. The "attack" here only changes a word.

</div>

<div lang="bn">

**Cross-site scripting (XSS)** হলো যখন কারও টাইপ করা লেখাকে page-এর অংশ হিসেবে ধরা হয়। `innerHTML` লেখাকে HTML হিসেবে পড়ে। `textContent` শুধু অক্ষর হিসেবে দেখায়। **Run** চেপে মিলিয়ে দেখুন। এখানকার "আক্রমণ" শুধু একটা শব্দ বদলায়।

</div>

```html
<p>innerHTML: <span id="unsafe"></span></p>
<p>textContent: <span id="safe"></span></p>
<p>Status: <b id="status">normal</b></p>

<script>
  const name = `Joy<img src="x" onerror="document.querySelector('#status').textContent = 'HIJACKED'">`;

  document.querySelector("#unsafe").innerHTML = name; // never do this
  document.querySelector("#safe").textContent = name; // always do this
</script>
```

<div lang="en">

A short safety list:

- Show user text with `textContent`.
- Validate on the server. The browser belongs to the visitor.
- Keep secrets and API keys on the server, never in page code.
- Use parameters in database queries. Never glue text into them.
- Never run `eval` on text that came from outside.
- Update your packages, and check them with `npm audit`.

</div>

<div lang="bn">

নিরাপত্তার ছোট তালিকা:

- মানুষের লেখা দেখান `textContent` দিয়ে।
- Server-এ যাচাই করুন। Browser তো ব্যবহারকারীর হাতে।
- গোপন তথ্য আর API key রাখুন server-এ, page-এর code-এ কখনো নয়।
- Database query-তে parameter ব্যবহার করুন, লেখা জোড়া দিয়ে query বানাবেন না।
- বাইরে থেকে আসা লেখার ওপর কখনো `eval` চালাবেন না।
- Package update রাখুন, `npm audit` দিয়ে পরীক্ষা করুন।

</div>

## Tests · Test

<div lang="en">

A **test** is a small program that checks another one. Node.js has a test runner built in. Good tests follow three steps: **arrange, act, assert**. Save this as `seats.test.mjs` and run `node --test`.

</div>

<div lang="bn">

**Test** হলো একটা ছোট program, যেটা আরেকটা program যাচাই করে। Node.js-এ test runner আগে থেকেই আছে। ভালো test-এর তিন ধাপ: **সাজানো, চালানো, মেলানো** (arrange, act, assert)। এটা `seats.test.mjs` নামে save করে `node --test` চালান।

</div>

```js node nocheck
import test from "node:test";
import assert from "node:assert/strict";

function createSeats() { // normally imported from your own file
  const sold = new Set();
  return {
    sell(seat) {
      if (sold.has(seat)) throw new Error("Already sold");
      sold.add(seat);
      return sold.size;
    },
  };
}

test("sells a free seat", () => {
  const seats = createSeats();       // arrange
  const count = seats.sell("C4");    // act
  assert.equal(count, 1);            // assert
});

test("refuses to sell the same seat twice", () => {
  const seats = createSeats();
  seats.sell("C4");
  assert.throws(() => seats.sell("C4"), /Already sold/);
});
```

```mermaid
flowchart LR
  A["Write a failing test"] --> B["Make it pass"]
  B --> C["Tidy the code"]
  C --> A
  D["A bug is reported"] --> A
```

<div lang="en">

Test the **behaviour** people depend on, not the private details. Every bug you fix should leave a test behind, so it can never return quietly.

</div>

<div lang="bn">

মানুষ যে **আচরণের** ওপর ভরসা করে, সেটা test করুন, ভেতরের খুঁটিনাটি নয়। প্রতিটা bug ঠিক করার পর একটা test রেখে যান, যাতে সেটা আর চুপচাপ ফিরতে না পারে।

</div>

## Watch out · সাবধান

<div lang="en">

- A test that has never failed proves little. Break the code on purpose once, and watch the test catch it.
- Forgetting `await` in an async test lets it pass before the work is finished.

</div>

<div lang="bn">

- যে test কখনো fail করেনি, সেটা তেমন কিছু প্রমাণ করে না। একবার ইচ্ছা করে code ভেঙে দেখুন test ধরতে পারে কি না।
- Async test-এ `await` ভুলে গেলে কাজ শেষ হওয়ার আগেই test পাস করে যায়।

</div>

## Mission · মিশন

<div lang="en">

Write checks for `fareForAge` (Day 6) at the edges: ages 4, 5, 11, 12, 59 and 60. Bugs like to live at edges.

</div>

<div lang="bn">

`fareForAge` (দিন ৬)-এর সীমানাগুলো যাচাই করুন: বয়স ৪, ৫, ১১, ১২, ৫৯ আর ৬০। Bug সীমানাতেই থাকতে ভালোবাসে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js node
import assert from "node:assert/strict";

function fareForAge(age, baseFare = 500) {
  if (age < 5) return 0;
  if (age < 12) return baseFare / 2;
  if (age >= 60) return baseFare * 0.8;
  return baseFare;
}

const cases = [[4, 0], [5, 250], [11, 250], [12, 500], [59, 500], [60, 400]];
for (const [age, expected] of cases) {
  assert.equal(fareForAge(age), expected, `age ${age}`);
}
console.log(cases.length, "edge cases passed");
```

```output
6 edge cases passed
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** The browser already validates the form. Why validate again on the server?

</div>

<div lang="bn">

**১.** Browser তো form যাচাই করছেই। Server-এ আবার কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Anyone can send a request without using your page.

</div>

<div lang="bn">

আপনার page ছাড়াই যে কেউ সরাসরি request পাঠাতে পারে।

</div>

</details>

<div lang="en">

**2.** What should you do right after fixing a bug?

</div>

<div lang="bn">

**২.** Bug ঠিক করার পরপরই কী করা উচিত?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Add a test that fails without the fix.

</div>

<div lang="bn">

এমন একটা test যোগ করা, যেটা ওই সমাধান না থাকলে fail করে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Anis opens the boy's notebook, which is full of code. "Come back after Eid," he tells him. "We will need you." Then he turns to Mitu. "Now. One place must own the truth. Let us build the server."

</div>

<div lang="bn">

আনিস ছেলেটার খাতা খুললেন, পাতায় পাতায় code। বললেন, "ঈদের পরে এসো। তোমাকে আমাদের লাগবে।" তারপর মিতুর দিকে ফিরলেন। "এবার। সত্যটা থাকবে এক জায়গায়। চলো server বানাই।"

</div>

---

[← Day 27 · দিন ২৭](day-27.md) | [All days · সব দিন](../README.md) | [Day 29 · দিন ২৯ →](day-29.md)
