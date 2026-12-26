# Day 5: The Seat Nobody Counted · দিন ৫: যে সিট কেউ গোনেনি

**26 days to Eid night · ঈদের রাতের ২৬ দিন বাকি**

<div lang="en">

**Today:** Repeating work with `for`, `while` and `for...of`, and avoiding off-by-one errors

</div>

<div lang="bn">

**আজ:** `for`, `while`, `for...of` দিয়ে কাজ বারবার করা, আর এক ঘরের ভুল এড়ানো

</div>

## Story · গল্প

<div lang="en">

The storm passes. The launches fill. On MV Shurma an old woman stands by the stairs, holding a ticket for seat 400.

"The machine says my seat does not exist," she says.

A clerk has been checking seats by hand, one by one, since dawn. Four hundred seats, nine launches. His eyes are red.

"The machine should do that," Mitu says.

"It does," says Farida Apa. "It checks 399 seats. Every trip, for a year, one person has been standing. Find out why."

</div>

<div lang="bn">

ঝড় থামল। লঞ্চ ভরতে শুরু করল। MV Shurma-র সিঁড়ির পাশে এক বৃদ্ধা দাঁড়িয়ে, হাতে ৪০০ নম্বর সিটের টিকিট।

তিনি বললেন, "মেশিন বলছে আমার সিট নাকি নেই।"

একজন কেরানি ভোর থেকে হাতে হাতে সিট মেলাচ্ছে। চারশো সিট, নয়টা লঞ্চ। তার চোখ লাল।

মিতু বলল, "এটা তো মেশিনের করার কথা।"

ফরিদা আপা বললেন, "করে তো। ৩৯৯টা সিট দেখে। এক বছর ধরে প্রতি ট্রিপে একজন করে মানুষ দাঁড়িয়ে গেছে। কেন, খুঁজে বের করো।"

</div>

## The for loop · for loop

<div lang="en">

A `for` loop has three parts: where to **start**, the condition to **continue**, and the **step** after each round.

</div>

<div lang="bn">

`for` loop-এর তিনটা অংশ: কোথা থেকে **শুরু**, কোন শর্তে **চলবে**, আর প্রতি পাকের পর কী **বদলাবে**।

</div>

```js
// start      continue?       step
for (let seat = 1; seat <= 4; seat++) {
  console.log("Checking seat", seat);
}
```

```output
Checking seat 1
Checking seat 2
Checking seat 3
Checking seat 4
```

```mermaid
flowchart LR
  A["let seat = 1"] --> B{"seat <= 4 ?"}
  B -->|Yes| C["Run the block"]
  C --> D["seat++"]
  D --> B
  B -->|No| E["Leave the loop"]
```

<div lang="en">

The old code said `seat < 400`, so the loop stopped at 399. This is an **off-by-one error**, one of the most common bugs in programming. Always test the first round and the last round.

</div>

<div lang="bn">

পুরোনো code-এ লেখা ছিল `seat < 400`, তাই loop ৩৯৯-এ থেমে যেত। একে বলে **off-by-one error**, programming-এর সবচেয়ে পরিচিত ভুলগুলোর একটা। সবসময় প্রথম পাক আর শেষ পাক পরীক্ষা করুন।

</div>

## While and for...of · while আর for...of

<div lang="en">

Use `while` when you do not know how many rounds you need. Use `for...of` to visit every item in a list.

</div>

<div lang="bn">

কত পাক লাগবে আগে জানা না থাকলে `while`। কোনো তালিকার প্রতিটা জিনিস একে একে দেখতে `for...of`।

</div>

```js
let waiting = 950;
let trips = 0;
while (waiting > 0) {
  waiting -= 400; // one launch leaves
  trips++;
}
console.log("Trips needed:", trips);

for (const name of ["Keya", "Shurma", "Jamuna"]) {
  console.log("MV", name);
}
```

```output
Trips needed: 3
MV Keya
MV Shurma
MV Jamuna
```

## Skip and stop · বাদ দেওয়া ও থামা

<div lang="en">

`continue` skips to the next round. `break` leaves the loop.

</div>

<div lang="bn">

`continue` এই পাকটা ছেড়ে পরেরটায় যায়। `break` পুরো loop থেকেই বেরিয়ে আসে।

</div>

```js
for (let seat = 1; seat <= 10; seat++) {
  if (seat === 2) continue; // broken seat
  if (seat === 5) break;    // section ends
  console.log(seat);
}
```

```output
1
3
4
```

## Watch out · সাবধান

<div lang="en">

- If nothing in a `while` loop changes its condition, it never ends and the page freezes.
- A semicolon after `for (...)`, as in `for (...);`, makes an empty loop. Your block then runs only once.

</div>

<div lang="bn">

- `while`-এর ভেতরে শর্তটা কখনো না বদলালে loop আর থামে না, page জমে যায়।
- `for (...);` এভাবে শেষে semicolon দিলে loop-টা খালি হয়ে যায়। আপনার block তখন মাত্র একবার চলে।

</div>

## Mission · মিশন

<div lang="en">

Print the seat map for 2 rows, A and B, with 3 seats each, one row per line: `A1 A2 A3`. Use a loop inside a loop.

</div>

<div lang="bn">

A আর B, দুই সারির সিট ম্যাপ ছাপুন। প্রতি সারিতে ৩টা সিট, এক লাইনে এক সারি: `A1 A2 A3`। Loop-এর ভেতরে loop লাগবে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
for (const row of ["A", "B"]) {
  let line = "";
  for (let n = 1; n <= 3; n++) {
    line += row + n + " ";
  }
  console.log(line.trim());
}
```

```output
A1 A2 A3
B1 B2 B3
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** How many times does `for (let i = 0; i < 5; i++)` run?

</div>

<div lang="bn">

**১.** `for (let i = 0; i < 5; i++)` কতবার চলে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Five times: 0, 1, 2, 3, 4.

</div>

<div lang="bn">

পাঁচবার: 0, 1, 2, 3, 4।

</div>

</details>

<div lang="en">

**2.** What is the difference between `break` and `continue`?

</div>

<div lang="bn">

**২.** `break` আর `continue`-এর পার্থক্য কী?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`break` ends the whole loop. `continue` ends only this round.

</div>

<div lang="bn">

`break` পুরো loop শেষ করে। `continue` শুধু এই পাকটা শেষ করে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The old woman sits down in seat 400. "First time in a year," she says, "that this launch has a place for me." That night Chhaya writes again: **26 days. You fixed one seat. I counted twelve.**

</div>

<div lang="bn">

বৃদ্ধা ৪০০ নম্বর সিটে বসলেন। বললেন, "এক বছরে এই প্রথম লঞ্চে আমার একটা জায়গা হলো।" সেই রাতে ছায়া আবার লিখল: **২৬ দিন। একটা সিট ঠিক করেছ। আমি গুনেছি বারোটা।**

</div>

---

[← Day 4 · দিন ৪](day-04.md) | [All days · সব দিন](../README.md) | [Day 6 · দিন ৬ →](day-06.md)
