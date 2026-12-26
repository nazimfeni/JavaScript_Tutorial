# Day 14: The Twelve Names · দিন ১৪: বারোটি নাম

**17 days to Eid night · ঈদের রাতের ১৭ দিন বাকি**

<div lang="en">

**Today:** Week 2 review, and a project that audits the passenger manifest

</div>

<div lang="bn">

**আজ:** সপ্তাহ ২-এর রিভিউ, আর যাত্রী তালিকা যাচাইয়ের প্রজেক্ট

</div>

## Story · গল্প

<div lang="en">

Mitu asks for the file nobody wants to open: last Eid night, MV Keya, 412 rows.

Chowdhury Shaheb stands in the doorway. "Why dig up last year?"

"Because it will happen again in seventeen days."

He says nothing. But he does not leave.

Mitu cleans the data, groups it by seat, and asks one question: *which seats were sold twice?* Twelve seats light up. Twenty-four names. Families who spent the night standing on an open deck, holding tickets that said they had a place.

"Anis knew," says Farida Apa softly. "He told us the count was wrong. We told him to be quiet and ship it."

</div>

<div lang="bn">

মিতু সেই file-টা চাইল যেটা কেউ খুলতে চায় না: গত ঈদের রাত, MV Keya, ৪১২টা সারি।

চৌধুরী সাহেব দরজায় দাঁড়িয়ে। "গত বছরের কথা টেনে লাভ কী?"

"কারণ সতেরো দিন পর আবার একই ঘটনা ঘটবে।"

তিনি কিছু বললেন না। তবে চলেও গেলেন না।

মিতু data পরিষ্কার করল, সিট ধরে ধরে ভাগ করল, তারপর একটাই প্রশ্ন করল: *কোন সিট দুইবার বিক্রি হয়েছে?* বারোটা সিট জ্বলে উঠল। চব্বিশটা নাম। যেসব পরিবার সারারাত খোলা ডেকে দাঁড়িয়ে ছিল, হাতে টিকিট, যাতে লেখা তাদের জায়গা আছে।

ফরিদা আপা আস্তে বললেন, "আনিস জানত। বলেছিল হিসাব মিলছে না। আমরা বলেছিলাম চুপ করে কাজটা নামিয়ে দাও।"

</div>

## The plan · পরিকল্পনা

```mermaid
flowchart LR
  A["Messy rows"] --> B["Clean<br/>trim, upper case, phone"]
  B --> C["Group by seat"]
  C --> D{"More than one<br/>name on a seat?"}
  D -->|Yes| E["Duplicate list"]
  D -->|No| F["Fine"]
```

## Build it · তৈরি করুন

```js
const rows = [
  " rahima begum , 01712-344417 , c4 ",
  "Kamal Hossain,+880 1812 000111,A1",
  "Nasrin Akter,01900000222,C4",
  "Joy Das,01600000333,A2",
];

const cleanPhone = (text) => text.replace(/\D/g, "").replace(/^880/, "0");
const titleCase = (text) =>
  text.split(" ").map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");

function parseRow(row) {
  const [name, phone, seat] = row.split(",").map((part) => part.trim());
  return { name: titleCase(name), phone: cleanPhone(phone), seat: seat.toUpperCase() };
}

function groupBySeat(passengers) {
  return passengers.reduce((groups, passenger) => {
    (groups[passenger.seat] ??= []).push(passenger); // make the list if missing
    return groups;
  }, {});
}

const findDuplicates = (groups) =>
  Object.entries(groups).filter(([, people]) => people.length > 1);

const passengers = rows.map(parseRow);
for (const [seat, people] of findDuplicates(groupBySeat(passengers))) {
  console.log(`Seat ${seat} sold ${people.length} times:`);
  for (const { name, phone } of people) console.log(`- ${name}, ${phone}`);
}
```

```output
Seat C4 sold 2 times:
- Rahima Begum, 01712344417
- Nasrin Akter, 01900000222
```

<div lang="en">

Each function does one step and never changes its input. That makes it easy to check each step alone. Modern engines also have `Object.groupBy(passengers, (p) => p.seat)`, which replaces `groupBySeat`.

The full version, which reads a CSV file, is in [projects/day-14-manifest](../projects/day-14-manifest/report.mjs). Run it from the course folder with `node projects/day-14-manifest/report.mjs`.

</div>

<div lang="bn">

প্রতিটা function একটা ধাপ করে, আর নিজের input কখনো বদলায় না। তাই প্রতিটা ধাপ আলাদা করে যাচাই করা সহজ। আধুনিক engine-এ `Object.groupBy(passengers, (p) => p.seat)` আছে, যা `groupBySeat`-এর কাজ করে দেয়।

CSV file পড়ে এমন পুরো version আছে [projects/day-14-manifest](../projects/day-14-manifest/report.mjs)-এ। Course folder থেকে চালান: `node projects/day-14-manifest/report.mjs`।

</div>

## Review · রিভিউ

<div lang="en">

- Arrays start at 0. `slice` copies, `splice` cuts (Day 8)
- Objects keep one thing's facts together (Day 9)
- `filter`, `map`, `reduce`: say the sentence, then write it (Day 10)
- Clean text before comparing it (Day 11)
- `=` copies the key, not the house (Day 12)
- Closures keep data private (Day 13)

</div>

<div lang="bn">

- Array শুরু 0 থেকে। `slice` copy করে, `splice` কাটে (দিন ৮)
- Object একটা জিনিসের সব তথ্য একসঙ্গে রাখে (দিন ৯)
- `filter`, `map`, `reduce`: আগে বাক্যটা বলুন, তারপর লিখুন (দিন ১০)
- তুলনার আগে লেখা পরিষ্কার করুন (দিন ১১)
- `=` চাবি copy করে, বাড়ি নয় (দিন ১২)
- Closure data গোপন রাখে (দিন ১৩)

</div>

## Mission · মিশন

<div lang="en">

Write `seatPrefixCount(passengers)` that counts passengers by the first letter of their seat. For the rows above, the result is `{ C: 2, A: 2 }`.

</div>

<div lang="bn">

`seatPrefixCount(passengers)` লিখুন, যা সিটের প্রথম অক্ষর ধরে যাত্রী গোনে। ওপরের সারিগুলোর জন্য ফল হবে `{ C: 2, A: 2 }`।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const passengers = [{ seat: "C4" }, { seat: "A1" }, { seat: "C4" }, { seat: "A2" }];

const seatPrefixCount = (list) =>
  list.reduce((counts, { seat }) => {
    const key = seat[0];
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});

console.log(seatPrefixCount(passengers));
```

```output
{ C: 2, A: 2 }
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why clean the seat code before grouping?

</div>

<div lang="bn">

**১.** ভাগ করার আগে সিটের code পরিষ্কার করতে হলো কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`c4` and `C4` would be different keys, and the duplicate would stay hidden.

</div>

<div lang="bn">

`c4` আর `C4` আলাদা key হয়ে যেত, আর ডুপ্লিকেটটা লুকিয়ে থাকত।

</div>

</details>

<div lang="en">

**2.** What does `??=` do?

</div>

<div lang="bn">

**২.** `??=` কী করে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

It assigns only when the current value is `null` or `undefined`.

</div>

<div lang="bn">

বর্তমান মান `null` বা `undefined` হলে তবেই নতুন মান বসায়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Chowdhury Shaheb reads all twenty-four names. Then he says, for the first time, "What do you need?" Mitu answers: "Passengers must see the truth themselves. On a live screen."

</div>

<div lang="bn">

চৌধুরী সাহেব চব্বিশটা নামই পড়লেন। তারপর এই প্রথম বললেন, "তোমার কী লাগবে?" মিতু বলল, "যাত্রীরা যেন সত্যিটা নিজের চোখে দেখতে পায়। একটা জীবন্ত স্ক্রিনে।"

</div>

---

[← Day 13 · দিন ১৩](day-13.md) | [All days · সব দিন](../README.md) | [Day 15 · দিন ১৫ →](day-15.md)
