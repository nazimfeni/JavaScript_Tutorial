# Day 9: Two Women Named Rahima · দিন ৯: দুই রহিমা

**22 days to Eid night · ঈদের রাতের ২২ দিন বাকি**

<div lang="en">

**Today:** Objects: grouping related facts under one roof

</div>

<div lang="bn">

**আজ:** Object: একই জিনিসের সব তথ্য এক ছাদের নিচে রাখা

</div>

## Story · গল্প

<div lang="en">

Two women stand at Counter 2. Both are named Rahima. One has paid for a cabin, one for the deck. Both say the cabin is theirs.

The clerk has three separate lists: names, phones, classes. Someone deleted a line from one of them last night, and now every phone number belongs to the person above.

"A person is not three lists," says Farida Apa. "A person has a name, a phone and a ticket, all in one place. Keep them together, or you will lose someone."

</div>

<div lang="bn">

২ নম্বর কাউন্টারে দুজন মহিলা দাঁড়িয়ে। দুজনের নামই রহিমা। একজন কেবিনের টাকা দিয়েছেন, আরেকজন ডেকের। দুজনেই বলছেন কেবিন তাঁর।

কেরানির কাছে তিনটা আলাদা তালিকা: নাম, ফোন, শ্রেণি। কাল রাতে কেউ একটা তালিকা থেকে একটা লাইন মুছেছে, আর এখন প্রতিটা ফোন নম্বর ঠিক ওপরের মানুষের হয়ে গেছে।

ফরিদা আপা বললেন, "মানুষ তিনটা তালিকা নয়। একজন মানুষের নাম, ফোন আর টিকিট এক জায়গায় থাকে। একসঙ্গে রাখো, নইলে কাউকে হারাবে।"

</div>

## One thing, many facts · এক জিনিস, অনেক তথ্য

<div lang="en">

An **object** stores **properties**, each a key and a value. Read them with a dot. Use square brackets when the key is in a variable.

</div>

<div lang="bn">

**Object** রাখে **property**, প্রতিটায় একটা key আর একটা value। ডট দিয়ে পড়ুন। Key যদি variable-এ থাকে, তাহলে square bracket ব্যবহার করুন।

</div>

```js
const passenger = {
  name: "Rahima Begum",
  phone: "01700000001",
  ticket: { travelClass: "cabin", seat: "C4" },
};

console.log(passenger.name);
console.log(passenger.ticket.seat);

const field = "phone";
console.log(passenger[field]);

passenger.paid = true;   // add
passenger.phone = "01700000009"; // change
delete passenger.paid;   // remove
console.log(Object.keys(passenger));
```

```output
Rahima Begum
C4
01700000001
[ 'name', 'phone', 'ticket' ]
```

```mermaid
flowchart TD
  P["passenger"] --> N["name: Rahima Begum"]
  P --> H["phone: 01700000009"]
  P --> T["ticket"]
  T --> C["travelClass: cabin"]
  T --> S["seat: C4"]
```

## Objects that act · যে object কাজও করে

<div lang="en">

A function inside an object is a **method**. Inside it, `this` means the object the method was called on. (Day 25 goes deeper.)

</div>

<div lang="bn">

Object-এর ভেতরের function-কে বলে **method**। তার ভেতরে `this` মানে যে object-এর ওপর method-টা ডাকা হয়েছে। (বিস্তারিত দিন ২৫-এ।)

</div>

```js
const launch = {
  name: "MV Keya",
  capacity: 400,
  sold: 398,
  seatsLeft() {
    return this.capacity - this.sold;
  },
};
console.log(launch.name, "has", launch.seatsLeft(), "seats left");
```

```output
MV Keya has 2 seats left
```

## Looking safely · নিরাপদে খোঁজা

<div lang="en">

Reading a property of `undefined` stops the program. **Optional chaining** `?.` stops quietly instead and gives `undefined`.

</div>

<div lang="bn">

`undefined`-এর property পড়তে গেলে program থেমে যায়। **Optional chaining** `?.` চুপচাপ থেমে `undefined` ফেরত দেয়।

</div>

```js
const walkIn = { name: "Kamal" }; // no ticket yet

console.log(walkIn.ticket?.seat);
console.log(walkIn.ticket?.seat ?? "No seat yet");

const fares = { deck: 300, chair: 500 };
for (const [travelClass, fare] of Object.entries(fares)) {
  console.log(travelClass, fare);
}
```

```output
undefined
No seat yet
deck 300
chair 500
```

## Watch out · সাবধান

<div lang="en">

- `Cannot read properties of undefined` means the thing **before** the dot is missing. Look to the left.
- Do not put `?.` everywhere. If a ticket must exist, a loud error is better than a silent blank.

</div>

<div lang="bn">

- `Cannot read properties of undefined` মানে ডটের **আগের** জিনিসটাই নেই। বাঁ দিকে তাকান।
- সব জায়গায় `?.` দেবেন না। টিকিট থাকতেই হবে এমন জায়গায় চুপচাপ ফাঁকা থাকার চেয়ে জোরে error আসা ভালো।

</div>

## Mission · মিশন

<div lang="en">

Settle the argument. Make an array of two Rahimas with different phones and classes. Loop through it and print the class for phone `01700000002`.

</div>

<div lang="bn">

ঝগড়াটা মেটান। আলাদা ফোন আর শ্রেণি দিয়ে দুই রহিমার একটা array বানান। Loop চালিয়ে `01700000002` নম্বরের শ্রেণি ছাপুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const passengers = [
  { name: "Rahima", phone: "01700000001", travelClass: "deck" },
  { name: "Rahima", phone: "01700000002", travelClass: "cabin" },
];

for (const p of passengers) {
  if (p.phone === "01700000002") console.log(p.name, p.travelClass);
}
```

```output
Rahima cabin
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** When do you need `obj[key]` instead of `obj.key`?

</div>

<div lang="bn">

**১.** কখন `obj.key`-এর বদলে `obj[key]` লাগে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

When the key's name is stored in a variable, or contains a space or a dash.

</div>

<div lang="bn">

যখন key-এর নাম variable-এ রাখা, অথবা নামে space বা dash আছে।

</div>

</details>

<div lang="en">

**2.** Why identify passengers by phone and not by name?

</div>

<div lang="bn">

**২.** যাত্রীকে নাম দিয়ে না চিনে ফোন দিয়ে চেনা হয় কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Names repeat. An identifier must be unique.

</div>

<div lang="bn">

নাম একাধিক জনের হতে পারে। পরিচয়ের চিহ্ন অনন্য হতে হয়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The right Rahima gets her cabin. Then Chowdhury Shaheb rings: "Total sales, by class, for last Eid. I am in the car. Ten minutes."

</div>

<div lang="bn">

আসল রহিমা কেবিন পেলেন। তখনই চৌধুরী সাহেবের ফোন, "গত ঈদের মোট বিক্রি, শ্রেণি ধরে ধরে। আমি গাড়িতে। দশ মিনিট সময়।"

</div>

---

[← Day 8 · দিন ৮](day-08.md) | [All days · সব দিন](../README.md) | [Day 10 · দিন ১০ →](day-10.md)
