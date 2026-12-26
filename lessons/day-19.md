# Day 19: The Silent Catch · দিন ১৯: নীরব catch

**12 days to Eid night · ঈদের রাতের ১২ দিন বাকি**

<div lang="en">

**Today:** Errors: throwing, catching, custom errors, and debugging

</div>

<div lang="bn">

**আজ:** Error: ছোড়া, ধরা, নিজের error বানানো, আর debugging

</div>

## Story · গল্প

<div lang="en">

The code is nine lines long. In the middle:

`catch (e) { /* They told me to hide this. I told them it matters. — A. */ }`

Every time the seat count failed last Eid, the program raised its hand and screamed. And this empty block put a pillow over its face.

Mitu removes the pillow. In one hour, the log fills with ninety errors nobody ever saw.

Chowdhury Shaheb turns pale. "So many problems. You have broken it!"

"No, sir," says Mitu. "It was always broken. Now it is honest."

</div>

<div lang="bn">

নয় লাইনের code। মাঝখানে লেখা:

`catch (e) { /* They told me to hide this. I told them it matters. — A. */ }`

গত ঈদে যতবার সিটের হিসাব ভেঙেছে, program হাত তুলে চিৎকার করেছে। আর এই খালি block তার মুখে বালিশ চেপে ধরেছে।

মিতু বালিশটা সরিয়ে দিল। এক ঘণ্টায় log ভরে গেল নব্বইটা error-এ, যা কেউ কোনোদিন দেখেনি।

চৌধুরী সাহেব ফ্যাকাশে হয়ে গেলেন। "এত সমস্যা! তুমি তো ভেঙে ফেলেছ!"

মিতু বলল, "না স্যার। এটা সবসময়ই ভাঙা ছিল। এখন শুধু সত্যি কথা বলছে।"

</div>

## Throw and catch · ছোড়া আর ধরা

<div lang="en">

`throw` stops the normal path and reports a problem. `try` watches risky code. `catch` receives the error. `finally` runs either way.

</div>

<div lang="bn">

`throw` স্বাভাবিক পথ থামিয়ে সমস্যাটা জানায়। `try` ঝুঁকির code-এর ওপর নজর রাখে। `catch` error-টা হাতে নেয়। `finally` দুই অবস্থাতেই চলে।

</div>

```js
function bookSeat(seat, sold) {
  if (sold.includes(seat)) {
    throw new Error(`Seat ${seat} is already sold`);
  }
  return `Booked ${seat}`;
}

for (const seat of ["A1", "A2"]) {
  try {
    console.log(bookSeat(seat, ["A2"]));
  } catch (error) {
    console.log("Problem:", error.message);
  } finally {
    console.log("Counter ready for the next person");
  }
}
```

```output
Booked A1
Counter ready for the next person
Problem: Seat A2 is already sold
Counter ready for the next person
```

```mermaid
flowchart TD
  A["try"] --> B{"Did something throw?"}
  B -->|No| D["finally"]
  B -->|Yes| C["catch: handle or rethrow"]
  C --> D
```

## Your own error types · নিজের error type

<div lang="en">

Expected problems (a sold seat) and real bugs (a typo) need different answers. A custom type lets you tell them apart. Handle what you understand and **rethrow** the rest.

</div>

<div lang="bn">

প্রত্যাশিত সমস্যা (সিট বিক্রি হয়ে গেছে) আর আসল bug (বানান ভুল) এক জিনিস নয়, উত্তরও আলাদা। নিজের type বানালে দুটো আলাদা করা যায়। যেটা বোঝেন সেটা সামলান, বাকিটা **আবার ছুড়ে দিন**।

</div>

```js
class BookingError extends Error {
  constructor(message, seat, options) {
    super(message, options);
    this.name = "BookingError";
    this.seat = seat;
  }
}

function handle(action) {
  try {
    return action();
  } catch (error) {
    if (error instanceof BookingError) return `Sorry: ${error.message} (${error.seat})`;
    throw error; // a real bug: do not hide it
  }
}

console.log(handle(() => { throw new BookingError("Seat taken", "C4"); }));

try {
  handle(() => seatz.length);
} catch (error) {
  console.log(error.name, "-", error.message);
}
```

```output
Sorry: Seat taken (C4)
ReferenceError - seatz is not defined
```

## How to debug · কীভাবে debug করবেন

<div lang="en">

1. **Read the error.** Type, message, then the first line of the stack that is your own file.
2. **Reproduce it** with the smallest input that still fails.
3. **Look, do not guess.** Put a breakpoint in the browser's **Sources** tab, or write `debugger;`. In Node.js use `node --inspect-brk app.js`.
4. **Change one thing** and run again.
5. **Explain the cause** in one sentence. If you cannot, you have not fixed it yet.

`console.table(list)` prints an array of objects as a neat table.

</div>

<div lang="bn">

1. **Error-টা পড়ুন।** ধরন, বার্তা, তারপর stack-এর প্রথম যে লাইনটা আপনার নিজের file-এর।
2. সবচেয়ে ছোট input দিয়ে সমস্যাটা **আবার ঘটান**।
3. **অনুমান নয়, দেখুন।** Browser-এর **Sources** tab-এ breakpoint দিন, অথবা লিখুন `debugger;`। Node.js-এ `node --inspect-brk app.js`।
4. **একটা জিনিস বদলে** আবার চালান।
5. **কারণটা** এক বাক্যে বলুন। বলতে না পারলে এখনো ঠিক হয়নি।

`console.table(list)` object-এর array-কে সুন্দর টেবিল করে ছাপে।

</div>

## Watch out · সাবধান

<div lang="en">

- An empty `catch` hides the evidence. At the very least, log the error.
- `throw "text"` loses the stack trace. Always throw an `Error`.

</div>

<div lang="bn">

- খালি `catch` প্রমাণ লুকিয়ে ফেলে। অন্তত error-টা log করুন।
- `throw "text"` লিখলে stack trace হারিয়ে যায়। সবসময় `Error` ছুড়ুন।

</div>

## Mission · মিশন

<div lang="en">

Write `parseFare(text)` that throws a `RangeError` for negative fares and a `TypeError` for text that is not a number. Test `"500"`, `"-5"` and `"abc"`.

</div>

<div lang="bn">

`parseFare(text)` লিখুন। ঋণাত্মক ভাড়ায় `RangeError`, আর সংখ্যা নয় এমন লেখায় `TypeError` ছুড়বে। `"500"`, `"-5"` আর `"abc"` দিয়ে পরীক্ষা করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function parseFare(text) {
  const fare = Number(text);
  if (Number.isNaN(fare)) throw new TypeError(`Not a number: ${text}`);
  if (fare < 0) throw new RangeError(`Fare cannot be negative: ${text}`);
  return fare;
}

for (const text of ["500", "-5", "abc"]) {
  try {
    console.log(parseFare(text));
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```output
500
RangeError: Fare cannot be negative: -5
TypeError: Not a number: abc
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** When should you rethrow an error?

</div>

<div lang="bn">

**১.** কখন error আবার ছুড়ে দেবেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

When you cannot handle it properly, so that someone higher up can see it.

</div>

<div lang="bn">

যখন ঠিকমতো সামলাতে পারবেন না, যাতে ওপরের কেউ সেটা দেখতে পায়।

</div>

</details>

<div lang="en">

**2.** Does `finally` run if `catch` throws again?

</div>

<div lang="bn">

**২.** `catch` আবার error ছুড়লে কি `finally` চলে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Yes. It runs before the error continues upward.

</div>

<div lang="bn">

হ্যাঁ। Error ওপরে যাওয়ার আগে `finally` চলে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Ninety errors, and all of them lead to one file. It is called `main.js`. It is nine thousand lines long.

</div>

<div lang="bn">

নব্বইটা error, সবগুলোর রাস্তা গিয়ে মিলেছে একটা file-এ। নাম `main.js`। নয় হাজার লাইন।

</div>

---

[← Day 18 · দিন ১৮](day-18.md) | [All days · সব দিন](../README.md) | [Day 20 · দিন ২০ →](day-20.md)
