# Day 12: The Copy That Was Not a Copy · দিন ১২: যে কপি আসলে কপি নয়

**19 days to Eid night · ঈদের রাতের ১৯ দিন বাকি**

<div lang="en">

**Today:** Reference and value, spread, destructuring, and safe copying

</div>

<div lang="bn">

**আজ:** Reference আর value, spread, destructuring, আর নিরাপদ copy

</div>

## Story · গল্প

<div lang="en">

"I made a copy first!" the clerk says for the fifth time. He is close to tears. "I only deleted from the copy!"

Mitu looks at the line: `const copy = passengers;`

The real list is empty. The copy is empty. Two hundred bookings are gone.

Farida Apa takes one key from her pocket, and then a second key. "Two keys," she says. "How many houses?"

"One," whispers the clerk.

"You did not copy the house. You cut a second key. And then you burned the house down."

</div>

<div lang="bn">

"আমি তো আগে কপি করেছিলাম!" কেরানি পঞ্চমবারের মতো বলল। তার চোখে প্রায় পানি। "আমি শুধু কপি থেকে মুছেছি!"

মিতু লাইনটা দেখল: `const copy = passengers;`

আসল তালিকা খালি। কপিও খালি। দুইশো বুকিং শেষ।

ফরিদা আপা পকেট থেকে একটা চাবি বের করলেন, তারপর আরেকটা। "দুইটা চাবি। বাড়ি কয়টা?"

"একটা," কেরানি ফিসফিস করে বলল।

"তুমি বাড়ির কপি করোনি। আরেকটা চাবি বানিয়েছ। তারপর বাড়িটাই পুড়িয়ে দিয়েছ।"

</div>

## Two keys, one house · দুই চাবি, এক বাড়ি

<div lang="en">

Simple values such as strings and numbers are copied. For arrays and objects, the variable holds a **reference**, which is a key to the house. Assigning it copies the key and not the house.

</div>

<div lang="bn">

String বা number-এর মতো সরল মান সত্যিই copy হয়। Array আর object-এর বেলায় variable-এ থাকে একটা **reference**, মানে বাড়ির চাবি। `=` দিলে চাবিটা copy হয়, বাড়ি নয়।

</div>

```js
const list = ["Rahima", "Kamal"];
const sameList = list;      // second key
const realCopy = [...list]; // second house

sameList.pop();
console.log(list);
console.log(realCopy);
console.log(list === sameList, list === realCopy);
```

```output
[ 'Rahima' ]
[ 'Rahima', 'Kamal' ]
true false
```

```mermaid
flowchart LR
  A["list"] --> H1["House 1<br/>Rahima"]
  B["sameList"] --> H1
  C["realCopy"] --> H2["House 2<br/>Rahima, Kamal"]
```

## Spread · Spread

<div lang="en">

`...` opens a box and pours out its contents. Use it to copy and change something in one step.

</div>

<div lang="bn">

`...` বাক্স খুলে ভেতরের সব ঢেলে দেয়। একসঙ্গে copy আর বদল করতে এটা কাজে লাগে।

</div>

```js
const ticket = { name: "Rahima", seat: "C4", paid: false };
const paidTicket = { ...ticket, paid: true };

console.log(ticket.paid, paidTicket.paid);
console.log([...["A1", "A2"], "A3"]);
```

```output
false true
[ 'A1', 'A2', 'A3' ]
```

<div lang="en">

Spread copies **one level** only. Objects inside are still shared. For a full copy, use `structuredClone`.

</div>

<div lang="bn">

Spread শুধু **এক স্তর** copy করে। ভেতরের object তখনও ভাগাভাগি থাকে। পুরো copy-র জন্য `structuredClone` ব্যবহার করুন।

</div>

```js
const booking = { id: 1, ticket: { seat: "C4" } };
const shallow = { ...booking };
const deep = structuredClone(booking);

booking.ticket.seat = "Z9";
console.log(shallow.ticket.seat, deep.ticket.seat);
```

```output
Z9 C4
```

## Destructuring · Destructuring

<div lang="en">

Destructuring unpacks values into variables. It also works in function parameters. `...rest` gathers whatever is left.

</div>

<div lang="bn">

Destructuring দিয়ে মানগুলো খুলে আলাদা variable-এ নেওয়া যায়। Function-এর parameter-এও চলে। বাকি সব এক জায়গায় জড়ো করে `...rest`।

</div>

```js
const { name, seat = "none", ...rest } = { name: "Kamal", phone: "017", age: 40 };
console.log(name, seat, rest);

const [first, , third] = ["Keya", "Shurma", "Jamuna"];
console.log(first, third);

const label = ({ name, seat }) => `${name} (${seat})`;
console.log(label({ name: "Rahima", seat: "C4" }));
```

```output
Kamal none { phone: '017', age: 40 }
Keya Jamuna
Rahima (C4)
```

## Watch out · সাবধান

<div lang="en">

- `{ a: 1 } === { a: 1 }` is `false`. Objects are equal only if they are the same house.
- A function that receives your array holds a key to it. If it changes the array, your array changes.

</div>

<div lang="bn">

- `{ a: 1 } === { a: 1 }` হলো `false`। একই বাড়ি হলে তবেই দুই object সমান।
- যে function আপনার array পায়, সে আসলে চাবি পায়। সে বদলালে আপনারটাই বদলে যায়।

</div>

## Mission · মিশন

<div lang="en">

Write `removePassenger(list, name)` that returns a **new** list without that passenger and leaves the original untouched. Prove it.

</div>

<div lang="bn">

`removePassenger(list, name)` লিখুন। এটা ওই যাত্রীকে বাদ দিয়ে একটা **নতুন** তালিকা দেবে, আসলটা অক্ষত থাকবে। প্রমাণও দেখান।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const removePassenger = (list, name) => list.filter((p) => p !== name);

const original = ["Rahima", "Kamal", "Joy"];
console.log(removePassenger(original, "Kamal"));
console.log(original);
```

```output
[ 'Rahima', 'Joy' ]
[ 'Rahima', 'Kamal', 'Joy' ]
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Does `const` protect an object from being changed?

</div>

<div lang="bn">

**১.** `const` কি object-কে বদলানো থেকে বাঁচায়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. It protects the key, not the house. `Object.freeze` locks one level of the house.

</div>

<div lang="bn">

না। এটা চাবিকে বাঁচায়, বাড়িকে নয়। `Object.freeze` বাড়ির এক স্তরে তালা দেয়।

</div>

</details>

<div lang="en">

**2.** When is spread not enough for copying?

</div>

<div lang="bn">

**২.** Copy-র জন্য কখন spread যথেষ্ট নয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

When there are objects or arrays inside. Then use `structuredClone`.

</div>

<div lang="bn">

ভেতরে আরও object বা array থাকলে। তখন `structuredClone` লাগে।

</div>

</details>

## To be continued · চলবে

<div lang="en">

Yesterday's printout saves them. Mitu types all two hundred names again until 3 AM. At 2:17, the screen flickers: **18 days. Ask who can touch the fare. — Chhaya**

</div>

<div lang="bn">

গতকালের ছাপা কাগজটা বাঁচিয়ে দিল। রাত তিনটা পর্যন্ত মিতু দুইশো নাম আবার টাইপ করল। ২:১৭-তে স্ক্রিন কেঁপে উঠল: **১৮ দিন। ভাড়ায় কে কে হাত দিতে পারে, খোঁজ নাও। — ছায়া**

</div>

---

[← Day 11 · দিন ১১](day-11.md) | [All days · সব দিন](../README.md) | [Day 13 · দিন ১৩ →](day-13.md)
