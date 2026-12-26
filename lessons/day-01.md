# Day 1: The Board Goes Dark · দিন ১: বোর্ড অন্ধকার

**30 days to Eid night · ঈদের রাতের ৩০ দিন বাকি**

<div lang="en">

**Today:** What JavaScript is, where it runs, and how to make it speak with `console.log`

</div>

<div lang="bn">

**আজ:** JavaScript কী, কোথায় চলে, আর `console.log` দিয়ে কীভাবে তাকে কথা বলাতে হয়

</div>

## Story · গল্প

<div lang="en">

Sadarghat, Dhaka. Six in the morning. Horns, fog, and four hundred people staring at a ticket board that has just gone black.

It is Mitu's first day as a junior developer at Padma Launch Service. Nobody says welcome. The owner, Chowdhury Shaheb, points at the board. "Thirty days until Eid night. Fifty thousand passengers. Fix it."

"Who built this system?" Mitu asks.

"Anis," says Farida Apa, the senior engineer. "He resigned after last Eid. No notes. No handover."

Then one line appears on the dead board, typed by no one in the room:

**30 days. The count will be wrong. — Chhaya**

The crowd murmurs. Farida Apa slides a keyboard towards Mitu. "We will find out who Chhaya is. First, make the board speak again."

</div>

<div lang="bn">

সদরঘাট, ঢাকা। সকাল ছয়টা। হর্ন, কুয়াশা, আর চারশো মানুষ তাকিয়ে আছে একটা টিকিট বোর্ডের দিকে, যেটা এইমাত্র কালো হয়ে গেল।

পদ্মা লঞ্চ সার্ভিসে জুনিয়র ডেভেলপার হিসেবে আজ মিতুর প্রথম দিন। কেউ স্বাগত জানাল না। মালিক চৌধুরী সাহেব বোর্ডটা দেখিয়ে বললেন, "ঈদের রাতের আর ত্রিশ দিন বাকি। পঞ্চাশ হাজার যাত্রী। এটা ঠিক করো।"

মিতু জিজ্ঞেস করল, "সিস্টেমটা কে বানিয়েছিল?"

সিনিয়র ইঞ্জিনিয়ার ফরিদা আপা বললেন, "আনিস। গত ঈদের পর চাকরি ছেড়ে দিয়েছে। কোনো নোট রেখে যায়নি, কিছু বুঝিয়েও দেয়নি।"

তখনই মৃত বোর্ডে একটা লাইন ফুটে উঠল। ঘরের কেউ সেটা টাইপ করেনি:

**৩০ দিন। হিসাব মিলবে না। — ছায়া**

ভিড়ের মধ্যে গুঞ্জন। ফরিদা আপা কিবোর্ডটা মিতুর দিকে ঠেলে দিলেন। "ছায়া কে, সেটা আমরা বের করব। আগে বোর্ডটাকে আবার কথা বলাও।"

</div>

## What JavaScript is · JavaScript কী

<div lang="en">

JavaScript is a programming language: a way to give a computer exact instructions. An **engine** reads your code and carries it out. Every browser has an engine inside it. **Node.js** puts the same kind of engine on your computer or server, outside the browser.

Three languages build a web page. HTML is the structure, CSS is the look, and JavaScript is the behaviour.

</div>

<div lang="bn">

JavaScript একটা programming language, মানে কম্পিউটারকে নিখুঁতভাবে নির্দেশ দেওয়ার উপায়। একটা **engine** আপনার code পড়ে আর সেই অনুযায়ী কাজ করে। প্রতিটা browser-এর ভেতরে একটা engine থাকে। **Node.js** সেই একই ধরনের engine browser-এর বাইরে, আপনার কম্পিউটার বা server-এ চালায়।

একটা web page তৈরি হয় তিনটা ভাষা দিয়ে। HTML হলো কাঠামো, CSS হলো চেহারা, আর JavaScript হলো আচরণ।

</div>

```mermaid
flowchart LR
  A["Your code<br/>app.js"] --> B["JavaScript engine"]
  B --> C["Browser<br/>pages, clicks, forms"]
  B --> D["Node.js<br/>servers, tools, files"]
```

## Make the board speak · বোর্ডকে কথা বলান

<div lang="en">

`console.log(...)` prints a value. The engine runs statements from top to bottom, one at a time. Text goes inside quotes. Numbers do not.

</div>

<div lang="bn">

`console.log(...)` একটা মান ছাপে। Engine ওপর থেকে নিচে, একবারে একটা করে statement চালায়। লেখা থাকে quote-এর ভেতরে, সংখ্যা থাকে quote ছাড়া।

</div>

```js
console.log("Padma Launch Service");
console.log("MV Keya leaves at", 8, "PM");
console.log(400 - 12);
```

```output
Padma Launch Service
MV Keya leaves at 8 PM
388
```

<div lang="en">

Three ways to run code:

1. **On this course site:** press **Run** under an example. You can edit the code first.
2. **In the browser:** press `F12`, open the **Console** tab, type, press Enter.
3. **With Node.js:** install it from [nodejs.org](https://nodejs.org), save the code as `app.js`, then run `node app.js` in a terminal.

</div>

<div lang="bn">

Code চালানোর তিনটা উপায়:

1. **এই course-এর site-এ:** উদাহরণের নিচে **Run** চাপুন। আগে code বদলেও নিতে পারেন।
2. **Browser-এ:** `F12` চেপে **Console** tab খুলুন, লিখুন, Enter চাপুন।
3. **Node.js দিয়ে:** [nodejs.org](https://nodejs.org) থেকে install করুন, code-টা `app.js` নামে save করুন, তারপর terminal-এ `node app.js` চালান।

</div>

## Comments · মন্তব্য

<div lang="en">

A comment is a note for people. The engine ignores it. Anis left none, and that is why today is hard. Write comments that explain **why**, not what.

</div>

<div lang="bn">

Comment হলো মানুষের জন্য লেখা নোট। Engine সেটা পড়ে না। আনিস কোনো নোট রেখে যায়নি, তাই আজকের দিনটা এত কঠিন। Comment-এ **কেন** লিখুন, কী হচ্ছে সেটা নয়।

</div>

```js
// The harbour master closes the gate 10 minutes early.
console.log("Gate closes at 7:50 PM");

/* A comment can also
   cover several lines. */
```

```output
Gate closes at 7:50 PM
```

## Watch out · সাবধান

<div lang="en">

- Forgetting quotes: `console.log(Keya)` looks for something *named* Keya and fails with `ReferenceError`.
- JavaScript is case-sensitive. `Console.log` is not `console.log`.

</div>

<div lang="bn">

- Quote ভুলে যাওয়া: `console.log(Keya)` লিখলে engine Keya *নামের* কিছু খোঁজে, না পেয়ে `ReferenceError` দেয়।
- JavaScript-এ বড় আর ছোট হাতের অক্ষর আলাদা। `Console.log` আর `console.log` এক নয়।

</div>

## Mission · মিশন

<div lang="en">

Print three lines for the crowd: the launch name (MV Shurma), its departure time, and the seats left if 400 seats exist and 275 are sold. Let JavaScript do the subtraction.

</div>

<div lang="bn">

ভিড়ের জন্য তিনটা লাইন ছাপুন: লঞ্চের নাম (MV Shurma), ছাড়ার সময়, আর কত সিট বাকি, যদি মোট ৪০০ সিটের ২৭৫টা বিক্রি হয়ে থাকে। বিয়োগটা JavaScript-কে করতে দিন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
console.log("MV Shurma");
console.log("Departs at 9 PM");
console.log("Seats left:", 400 - 275);
```

```output
MV Shurma
Departs at 9 PM
Seats left: 125
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What is the difference between `console.log(5 + 5)` and `console.log("5 + 5")`?

</div>

<div lang="bn">

**১.** `console.log(5 + 5)` আর `console.log("5 + 5")`-এর পার্থক্য কী?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The first does the sum and prints `10`. The second prints the text `5 + 5` as it is.

</div>

<div lang="bn">

প্রথমটা যোগ করে `10` ছাপে। দ্বিতীয়টা লেখাটা যেমন আছে তেমনই ছাপে: `5 + 5`।

</div>

</details>

<div lang="en">

**2.** Can JavaScript run without a browser?

</div>

<div lang="bn">

**২.** Browser ছাড়া কি JavaScript চলে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Yes. Node.js runs it on a computer or a server.

</div>

<div lang="bn">

হ্যাঁ। Node.js কম্পিউটার বা server-এ JavaScript চালায়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The board glows again and the crowd cheers. Then Mitu reads the second row: *MV Keya: undefined passengers.*

</div>

<div lang="bn">

বোর্ড আবার জ্বলে উঠল, ভিড় হাততালি দিল। তারপর মিতু দ্বিতীয় সারিটা পড়ল: *MV Keya: undefined passengers.*

</div>

---

[All days · সব দিন](../README.md) | [Day 2 · দিন ২ →](day-02.md)
