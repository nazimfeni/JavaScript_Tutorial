# Day 7: Before Sunset · দিন ৭: সূর্যাস্তের আগে

**24 days to Eid night · ঈদের রাতের ২৪ দিন বাকি**

<div lang="en">

**Today:** Week 1 review, and your first project: a fare calculator

</div>

<div lang="bn">

**আজ:** সপ্তাহ ১-এর রিভিউ, আর প্রথম প্রজেক্ট: ভাড়ার ক্যালকুলেটর

</div>

## Story · গল্প

<div lang="en">

Seven hours. A blank file. Chowdhury Shaheb has already ordered sweets for the visitors.

Mitu types fast, deletes, types again. Everything breaks.

Farida Apa closes the laptop lid. "Paper first. What goes in? What comes out? What can go wrong?"

Mitu writes three short lists on the back of a ticket. Then, one small function at a time, the calculator begins to breathe. Not a clever program. A clear one.

At 5:41 PM the visitors step onto the pontoon.

</div>

<div lang="bn">

হাতে সাত ঘণ্টা। সামনে ফাঁকা একটা file। চৌধুরী সাহেব অতিথিদের জন্য মিষ্টিও আনিয়ে ফেলেছেন।

মিতু দ্রুত টাইপ করে, মোছে, আবার টাইপ করে। সব ভেঙে যাচ্ছে।

ফরিদা আপা ল্যাপটপের ঢাকনা নামিয়ে দিলেন। "আগে কাগজ। কী ঢুকবে? কী বেরোবে? কী কী ভুল হতে পারে?"

মিতু একটা টিকিটের উল্টো পিঠে তিনটা ছোট তালিকা লিখল। তারপর একটা একটা ছোট function জুড়ে ক্যালকুলেটরটা যেন শ্বাস নিতে শুরু করল। চালাক program নয়, পরিষ্কার program।

বিকেল ৫:৪১। অতিথিরা পন্টুনে পা রাখলেন।

</div>

## The plan · পরিকল্পনা

<div lang="en">

| Question | Answer |
| --- | --- |
| What goes in? | class, age, number of seats, storm signal |
| What comes out? | a total, or a clear reason for refusing |
| What can go wrong? | text instead of numbers, unknown class, a storm |

</div>

<div lang="bn">

| প্রশ্ন | উত্তর |
| --- | --- |
| কী ঢুকবে? | শ্রেণি, বয়স, সিট সংখ্যা, ঝড়ের সংকেত |
| কী বেরোবে? | মোট টাকা, অথবা না দেওয়ার পরিষ্কার কারণ |
| কী ভুল হতে পারে? | সংখ্যার বদলে লেখা, অচেনা শ্রেণি, ঝড় |

</div>

```mermaid
flowchart TD
  I["class, age, seats, signal"] --> V{"Valid input?"}
  V -->|No| E1["Explain the problem"]
  V -->|Yes| S{"signal >= 4 ?"}
  S -->|Yes| E2["Trip cancelled"]
  S -->|No| B["Base fare by class"]
  B --> D["Discount by age"]
  D --> T["(fare + charge) × seats"]
```

## Build it · তৈরি করুন

```js
const SERVICE_CHARGE = 20;

function baseFareFor(travelClass) {
  switch (travelClass) {
    case "deck": return 300;
    case "chair": return 500;
    case "cabin": return 1200;
    default: return null;
  }
}

function applyAgeRule(fare, age) {
  if (age < 5) return 0;
  if (age < 12) return fare / 2;
  if (age >= 60) return fare * 0.8;
  return fare;
}

function quote(travelClass, ageText, seatsText, signal) {
  const age = Number(ageText);
  const seats = Number(seatsText);
  const baseFare = baseFareFor(travelClass);

  if (baseFare === null) return "Unknown class: " + travelClass;
  if (Number.isNaN(age) || age < 0) return "Please enter a valid age.";
  if (!Number.isInteger(seats) || seats < 1) return "Please enter a valid seat count.";
  if (signal >= 4) return "Trip cancelled: storm signal " + signal;

  const fare = applyAgeRule(baseFare, age);
  return "Total: " + (fare + SERVICE_CHARGE) * seats + " taka";
}

console.log(quote("chair", "30", "2", 1));
console.log(quote("cabin", "67", "1", 1));
console.log(quote("chair", "abc", "2", 1));
console.log(quote("deck", "30", "2", 4));
```

```output
Total: 1040 taka
Total: 980 taka
Please enter a valid age.
Trip cancelled: storm signal 4
```

<div lang="en">

Notice the shape. Bad input is turned away at the door, so the main calculation at the end stays short. These early returns are called **guard clauses**.

The full page version is in [projects/day-07-fare-calculator](../projects/day-07-fare-calculator/index.html).

</div>

<div lang="bn">

গঠনটা খেয়াল করুন। ভুল input দরজা থেকেই ফিরে যায়, তাই শেষের আসল হিসাবটা ছোট থাকে। এমন আগেভাগে `return` করাকে বলে **guard clause**।

পুরো page-টা আছে [projects/day-07-fare-calculator](../projects/day-07-fare-calculator/index.html)-এ।

</div>

## Review · রিভিউ

<div lang="en">

- `const` first, `let` when needed (Day 2)
- Convert text to numbers before doing maths, compare with `===` (Day 3)
- Most serious condition first (Day 4)
- Test the first and last round of a loop (Day 5)
- One function, one job (Day 6)

</div>

<div lang="bn">

- আগে `const`, দরকার হলে `let` (দিন ২)
- হিসাবের আগে লেখাকে সংখ্যা বানান, তুলনা `===` দিয়ে (দিন ৩)
- সবচেয়ে গুরুতর শর্ত আগে (দিন ৪)
- Loop-এর প্রথম ও শেষ পাক পরীক্ষা করুন (দিন ৫)
- এক function, এক কাজ (দিন ৬)

</div>

## Mission · মিশন

<div lang="en">

Write `groupDiscount(total, seats)`: 10 or more seats get 10% off, 5 to 9 get 5% off. Test it with a total of 1000 for 4, 5 and 10 seats.

</div>

<div lang="bn">

`groupDiscount(total, seats)` লিখুন: ১০ বা তার বেশি সিটে ১০% ছাড়, ৫ থেকে ৯ সিটে ৫% ছাড়। মোট ১০০০ টাকা ধরে ৪, ৫ আর ১০ সিটে পরীক্ষা করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function groupDiscount(total, seats) {
  if (seats >= 10) return total * 0.9;
  if (seats >= 5) return total * 0.95;
  return total;
}

console.log(groupDiscount(1000, 4), groupDiscount(1000, 5), groupDiscount(1000, 10));
```

```output
1000 950 900
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why check the input before calculating?

</div>

<div lang="bn">

**১.** হিসাবের আগে input পরীক্ষা করবেন কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Because one `NaN` spreads through every later calculation, and the error shows up far from its cause.

</div>

<div lang="bn">

কারণ একটা `NaN` পরের সব হিসাবে ছড়িয়ে পড়ে, আর ভুলটা ধরা পড়ে আসল কারণ থেকে অনেক দূরে।

</div>

</details>

<div lang="en">

**2.** Why is `SERVICE_CHARGE` written once at the top?

</div>

<div lang="bn">

**২.** `SERVICE_CHARGE` কেন ওপরে একবার লেখা?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

When the charge changes, only one line changes. There will be no eleven copies again.

</div>

<div lang="bn">

চার্জ বদলালে একটা লাইনই বদলাতে হবে। আবার এগারো কপি হবে না।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The visitors leave happy. The sweets are gone. Then the monsoon breaks through the office roof, straight onto the only paper copy of tomorrow's passenger list.

</div>

<div lang="bn">

অতিথিরা খুশি হয়ে গেলেন। মিষ্টিও শেষ। তখনই অফিসের ছাদ চুঁইয়ে বৃষ্টি নামল, সোজা কালকের যাত্রী তালিকার একমাত্র কাগজটার ওপর।

</div>

---

[← Day 6 · দিন ৬](day-06.md) | [All days · সব দিন](../README.md) | [Day 8 · দিন ৮ →](day-08.md)
