# Day 11: The Lost Child · দিন ১১: হারানো শিশু

**20 days to Eid night · ঈদের রাতের ২০ দিন বাকি**

<div lang="en">

**Today:** Working with strings: cleaning, searching, templates, and a first look at regular expressions

</div>

<div lang="bn">

**আজ:** String নিয়ে কাজ: পরিষ্কার করা, খোঁজা, template, আর regular expression-এর শুরু

</div>

## Story · গল্প

<div lang="en">

A boy of five. Lost in a crowd of nine thousand.

On his wrist is a paper band with his father's number, half rubbed away: it ends in **4417**.

"Search the passenger list!" Mitu types. *No results.* Again. *No results.*

The numbers are there, but every clerk typed them differently. `017-1234-4417`. `+880 1712 344417`. ` 01712344417 `. To a person they are one number. To a computer they are three.

"Clean first," says Farida Apa. "Then search. Hurry."

</div>

<div lang="bn">

পাঁচ বছরের একটা ছেলে। নয় হাজার মানুষের ভিড়ে হারিয়ে গেছে।

তার কবজিতে কাগজের ব্যান্ডে বাবার নম্বর, অর্ধেক মুছে গেছে। শেষে আছে **4417**।

"যাত্রী তালিকায় খোঁজো!" মিতু টাইপ করল। *কিছু পাওয়া যায়নি।* আবার। *কিছু পাওয়া যায়নি।*

নম্বরটা আছে, কিন্তু একেক কেরানি একেকভাবে লিখেছে। `017-1234-4417`। `+880 1712 344417`। ` 01712344417 `। মানুষের চোখে একটাই নম্বর। কম্পিউটারের চোখে তিনটা।

ফরিদা আপা বললেন, "আগে পরিষ্কার করো। তারপর খোঁজো। জলদি।"

</div>

## Useful string tools · কাজের string method

<div lang="en">

Strings never change. Every method returns a **new** string, so keep the result.

</div>

<div lang="bn">

String কখনো বদলায় না। প্রতিটা method একটা **নতুন** string দেয়, তাই ফলটা ধরে রাখতে হবে।

</div>

```js
const raw = "  Rahima Begum  ";
const name = raw.trim();

console.log(name.toUpperCase());
console.log(name.includes("Begum"));
console.log(name.slice(0, 6));
console.log(name.split(" "));
console.log(["A1", "A2", "A3"].join(", "));
console.log("7".padStart(3, "0"));
```

```output
RAHIMA BEGUM
true
Rahima
[ 'Rahima', 'Begum' ]
A1, A2, A3
007
```

## Template literals · Template literal

<div lang="en">

Backticks let you place values inside text with `${...}` and write several lines.

</div>

<div lang="bn">

Backtick দিয়ে লেখার ভেতরে `${...}` বসিয়ে মান ঢোকানো যায়, কয়েক লাইনেও লেখা যায়।

</div>

```js
const launch = "MV Keya";
const seat = "C4";
const fare = 1200;

console.log(`${launch} | Seat ${seat}
Total: ${fare + 20} taka`);
```

```output
MV Keya | Seat C4
Total: 1220 taka
```

## Patterns · প্যাটার্ন

<div lang="en">

A **regular expression** describes a pattern. `\D` is anything that is not a digit, `\d` is a digit, `^` is the start, `$` is the end, `{9}` is "exactly nine times", and `g` means "all of them".

</div>

<div lang="bn">

**Regular expression** একটা প্যাটার্ন বর্ণনা করে। `\D` মানে সংখ্যা ছাড়া যেকোনো কিছু, `\d` মানে একটা সংখ্যা, `^` শুরু, `$` শেষ, `{9}` মানে "ঠিক নয়বার", আর `g` মানে "সবগুলো"।

</div>

```js
function cleanPhone(text) {
  const digits = text.replace(/\D/g, ""); // drop everything but digits
  return digits.replace(/^880/, "0");     // +880 1... becomes 01...
}

const isMobile = (phone) => /^01\d{9}$/.test(phone);

for (const p of ["017-1234-4417", "+880 1712 344417", " 01712344417 "]) {
  const phone = cleanPhone(p);
  console.log(phone, isMobile(phone), phone.endsWith("4417"));
}
```

```output
01712344417 true true
01712344417 true true
01712344417 true true
```

```mermaid
flowchart TD
  A["+880 1712 344417"] -->|remove non-digits| B["8801712344417"]
  B -->|880 at start becomes 0| C["01712344417"]
  C -->|test pattern| D["valid"]
```

## Watch out · সাবধান

<div lang="en">

- `name.trim();` on its own line does nothing useful. Write `name = name.trim()`.
- Keep phone numbers as strings. `Number("017...")` throws away the first zero.

</div>

<div lang="bn">

- শুধু `name.trim();` লিখলে লাভ নেই। লিখুন `name = name.trim()`।
- ফোন নম্বর string হিসেবেই রাখুন। `Number("017...")` শুরুর শূন্যটা ফেলে দেয়।

</div>

## Mission · মিশন

<div lang="en">

Write `maskPhone(phone)` so that a public screen shows only the first 3 and last 2 digits: `017******17`.

</div>

<div lang="bn">

`maskPhone(phone)` লিখুন, যাতে সবার সামনের স্ক্রিনে শুধু প্রথম ৩টা আর শেষ ২টা সংখ্যা দেখা যায়: `017******17`।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const maskPhone = (phone) =>
  phone.slice(0, 3) + "*".repeat(phone.length - 5) + phone.slice(-2);

console.log(maskPhone("01712344417"));
```

```output
017******17
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why did the first search find nothing?

</div>

<div lang="bn">

**১.** প্রথম খোঁজায় কিছু পাওয়া গেল না কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The same number was stored in different formats, and string comparison needs an exact match.

</div>

<div lang="bn">

একই নম্বর নানা রূপে রাখা ছিল, আর string মেলাতে হলে হুবহু এক হতে হয়।

</div>

</details>

<div lang="en">

**2.** What does `/^01\d{9}$/` accept?

</div>

<div lang="bn">

**২.** `/^01\d{9}$/` কী গ্রহণ করে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Exactly 11 digits that start with 01, and nothing else.

</div>

<div lang="bn">

01 দিয়ে শুরু ঠিক ১১টা সংখ্যা, আর কিছু নয়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The father is on MV Jamuna, two minutes from leaving. The launch is held. The boy runs. Nobody in the office can speak for a while. That night a clerk "tests something" on the real passenger list.

</div>

<div lang="bn">

বাবা MV Jamuna-য়, ছাড়তে আর দুই মিনিট। লঞ্চ থামানো হলো। ছেলেটা দৌড় দিল। অফিসে কিছুক্ষণ কেউ কথা বলতে পারল না। সেই রাতে এক কেরানি আসল যাত্রী তালিকায় "একটু পরীক্ষা" করতে গেল।

</div>

---

[← Day 10 · দিন ১০](day-10.md) | [All days · সব দিন](../README.md) | [Day 12 · দিন ১২ →](day-12.md)
