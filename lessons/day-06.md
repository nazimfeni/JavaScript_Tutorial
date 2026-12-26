# Day 6: Eleven Copies of One Mistake · দিন ৬: এক ভুলের এগারো কপি

**25 days to Eid night · ঈদের রাতের ২৫ দিন বাকি**

<div lang="en">

**Today:** Functions, parameters, return values, and arrow functions

</div>

<div lang="bn">

**আজ:** Function, parameter, return value আর arrow function

</div>

## Story · গল্প

<div lang="en">

"The government cut the service charge," says Chowdhury Shaheb. "Change it. Two minutes, yes?"

Mitu changes it. Then Counter 5 calls: old price. Mitu fixes Counter 5. Then the website calls. Then the phone desk.

By evening Mitu has found the same formula pasted in **eleven** places. Ten are updated. In the eleventh, someone typed 15 where it should say 1.5, and passengers have been overpaying since spring.

"One recipe," says Bablu, pouring tea. "I have one recipe. If the sugar changes, I change it once. Why do you people write it on eleven walls?"

</div>

<div lang="bn">

চৌধুরী সাহেব বললেন, "সরকার সার্ভিস চার্জ কমিয়েছে। বদলে দাও। দুই মিনিটের কাজ, তাই না?"

মিতু বদলে দিল। তারপর ৫ নম্বর কাউন্টার ফোন করল: পুরোনো দাম। মিতু সেটাও ঠিক করল। তারপর ওয়েবসাইট। তারপর ফোন ডেস্ক।

সন্ধ্যা নাগাদ মিতু দেখল একই সূত্র **এগারো** জায়গায় পেস্ট করা। দশটা ঠিক হয়েছে। এগারো নম্বরে কেউ ১.৫-এর জায়গায় লিখেছে ১৫। বসন্তকাল থেকে যাত্রীরা বেশি টাকা দিয়ে আসছে।

চা ঢালতে ঢালতে বাবলু বলল, "আমার রেসিপি একটাই। চিনি বদলালে একবারই বদলাই। আপনারা এগারোটা দেয়ালে লেখেন কেন?"

</div>

## Write it once · একবারই লিখুন

<div lang="en">

A **function** is a named recipe. **Parameters** are its ingredients. `return` hands back the result and ends the function.

</div>

<div lang="bn">

**Function** হলো নাম দেওয়া একটা রেসিপি। **Parameter** হলো তার উপকরণ। `return` ফলাফল হাতে তুলে দেয় আর function সেখানেই শেষ হয়।

</div>

```js
function totalFare(fare, seats) {
  const charge = 20;
  return (fare + charge) * seats;
}

console.log(totalFare(500, 2));
console.log(totalFare(300, 1));
```

```output
1040
320
```

```mermaid
flowchart LR
  A["Arguments<br/>500, 2"] --> F["totalFare(fare, seats)"]
  F --> R["return 1040"]
  C1["Counter 5"] --> F
  C2["Website"] --> F
  C3["Phone desk"] --> F
```

## Default values · ডিফল্ট মান

```js
function greet(name = "passenger") {
  return "Welcome, " + name;
}

console.log(greet("Rahima"));
console.log(greet());
```

```output
Welcome, Rahima
Welcome, passenger
```

## Arrow functions · Arrow function

<div lang="en">

An arrow function is a shorter form. With a single expression you can drop the braces and `return`. Functions are values too, so you can store one in a variable or hand it to another function. A function passed to another function is called a **callback**.

</div>

<div lang="bn">

Arrow function হলো ছোট রূপ। একটাই expression থাকলে `{ }` আর `return` বাদ দেওয়া যায়। Function নিজেও একটা মান, তাই variable-এ রাখা যায়, অন্য function-এর হাতেও দেওয়া যায়। যে function অন্য function-এর হাতে দেওয়া হয়, তাকে বলে **callback**।

</div>

```js
const half = (fare) => fare / 2;
const full = (fare) => fare;

function printTicket(fare, rule) { // rule is a callback
  console.log("Pay", rule(fare));
}

printTicket(500, half);
printTicket(500, full);
```

```output
Pay 250
Pay 500
```

## Watch out · সাবধান

<div lang="en">

- Forgetting `return` makes the function give back `undefined`.
- `half` is the function itself. `half(500)` calls it. Pass the first and use the second.
- One function, one job. If its name needs "and", split it.

</div>

<div lang="bn">

- `return` ভুলে গেলে function থেকে `undefined` আসে।
- `half` হলো function-টা নিজে। `half(500)` মানে সেটা চালানো। হাতে দেওয়ার সময় প্রথমটা, কাজ করানোর সময় দ্বিতীয়টা।
- এক function, এক কাজ। নামে "and" লাগলে দুই ভাগ করুন।

</div>

## Mission · মিশন

<div lang="en">

Turn the Day 4 age rules into a function `fareForAge(age, baseFare = 500)` that returns early. Test ages 3, 8, 30 and 67.

</div>

<div lang="bn">

দিন ৪-এর বয়সের নিয়মগুলো দিয়ে `fareForAge(age, baseFare = 500)` function বানান, শর্ত মিললেই `return` করবে। ৩, ৮, ৩০ আর ৬৭ বয়স দিয়ে পরীক্ষা করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function fareForAge(age, baseFare = 500) {
  if (age < 5) return 0;
  if (age < 12) return baseFare / 2;
  if (age >= 60) return baseFare * 0.8;
  return baseFare;
}

for (const age of [3, 8, 30, 67]) {
  console.log(age, fareForAge(age));
}
```

```output
3 0
8 250
30 500
67 400
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What is the difference between a parameter and an argument?

</div>

<div lang="bn">

**১.** Parameter আর argument-এর পার্থক্য কী?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

A parameter is the name in the recipe. An argument is the real value you pass in.

</div>

<div lang="bn">

Parameter হলো রেসিপিতে লেখা নাম। Argument হলো চালানোর সময় দেওয়া আসল মান।

</div>

</details>

<div lang="en">

**2.** Does code after `return` run?

</div>

<div lang="bn">

**২.** `return`-এর পরের code কি চলে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. `return` ends the function at once.

</div>

<div lang="bn">

না। `return` হলেই function শেষ।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Eleven formulas become one. Chowdhury Shaheb watches over Mitu's shoulder. "Good. Tomorrow at sunset the minister's office visits. I want a working fare calculator."

</div>

<div lang="bn">

এগারোটা সূত্র একটা হয়ে গেল। চৌধুরী সাহেব মিতুর কাঁধের ওপর দিয়ে দেখছিলেন। "ভালো। কাল সূর্যাস্তে মন্ত্রীর দপ্তর থেকে লোক আসবে। আমার একটা চালু ভাড়ার ক্যালকুলেটর চাই।"

</div>

---

[← Day 5 · দিন ৫](day-05.md) | [All days · সব দিন](../README.md) | [Day 7 · দিন ৭ →](day-07.md)
