# Day 8: The Wet Passenger List · দিন ৮: ভেজা যাত্রী তালিকা

**23 days to Eid night · ঈদের রাতের ২৩ দিন বাকি**

<div lang="en">

**Today:** Arrays: ordered lists, and how to add, remove and find items

</div>

<div lang="bn">

**আজ:** Array: সাজানো তালিকা, আর তাতে যোগ করা, বাদ দেওয়া ও খোঁজা

</div>

## Story · গল্প

<div lang="en">

Ink runs down the page. Two hundred names are turning into blue rivers.

"Read them to me!" Mitu shouts, already typing. Bablu holds the paper up to the lamp and calls out what is left: "Rahima! Kamal! Something... Nasrin!"

Mitu creates `passenger1`, `passenger2`, `passenger3`... and stops. Two hundred variables? And what if someone cancels?

"You do not carry two hundred cups in two hundred hands," says Bablu. "You use a tray."

</div>

<div lang="bn">

কাগজ বেয়ে কালি গড়িয়ে পড়ছে। দুইশো নাম নীল নদী হয়ে যাচ্ছে।

"আমাকে পড়ে শোনাও!" মিতু টাইপ করতে করতেই চেঁচিয়ে উঠল। বাবলু কাগজটা আলোর সামনে ধরে যতটুকু বোঝা যায় পড়তে লাগল, "রহিমা! কামাল! কী যেন... নাসরিন!"

মিতু `passenger1`, `passenger2`, `passenger3` বানাতে গিয়ে থেমে গেল। দুইশোটা variable? আর কেউ টিকিট বাতিল করলে?

বাবলু বলল, "দুইশো কাপ কেউ দুইশো হাতে নেয় না। ট্রে নেয়।"

</div>

## A tray for values · মানের ট্রে

<div lang="en">

An **array** holds many values in order. Each has an **index**, and counting starts at **0**. `length` is the number of items, so the last index is `length - 1`. The shortcut `at(-1)` reads from the end.

</div>

<div lang="bn">

**Array** অনেকগুলো মান ক্রমানুসারে রাখে। প্রতিটার একটা **index** থাকে, আর গোনা শুরু হয় **0** থেকে। `length` হলো মোট সংখ্যা, তাই শেষ index হলো `length - 1`। শেষ দিক থেকে পড়ার সহজ উপায় `at(-1)`।

</div>

```js
const passengers = ["Rahima", "Kamal", "Nasrin"];

console.log(passengers[0]);
console.log(passengers.length);
console.log(passengers.at(-1));
console.log(passengers[9]); // nothing there
```

```output
Rahima
3
Nasrin
undefined
```

```mermaid
flowchart LR
  subgraph passengers
    direction LR
    A["index 0<br/>Rahima"] --- B["index 1<br/>Kamal"] --- C["index 2<br/>Nasrin"]
  end
  L["length = 3"] --- passengers
```

## Add and remove · যোগ ও বাদ

```js
const queue = ["Rahima", "Kamal"];

queue.push("Nasrin");        // add at the end
queue.unshift("Captain");    // add at the start
console.log(queue);

console.log(queue.shift());  // remove the first
console.log(queue.pop());    // remove the last
console.log(queue);
```

```output
[ 'Captain', 'Rahima', 'Kamal', 'Nasrin' ]
Captain
Nasrin
[ 'Rahima', 'Kamal' ]
```

<div lang="en">

`const` stops you giving the *name* a new array. It does not freeze what is inside.

</div>

<div lang="bn">

`const` শুধু *নামটাকে* নতুন array দেওয়া আটকায়। ভেতরের জিনিস বদলানো আটকায় না।

</div>

## Find and cut · খোঁজা ও কাটা

<div lang="en">

`slice(start, end)` **copies** a part and leaves the original alone. `splice(start, count)` **removes** from the original. One letter apart, and very different.

</div>

<div lang="bn">

`slice(start, end)` একটা অংশ **copy** করে, আসলটা একই থাকে। `splice(start, count)` আসল array থেকেই **কেটে নেয়**। নামে এক অক্ষরের পার্থক্য, কাজে বিরাট।

</div>

```js
const seats = ["A1", "A2", "A3", "A4"];

console.log(seats.includes("A3"));
console.log(seats.indexOf("A3"));
console.log(seats.indexOf("Z9"));   // not found
console.log(seats.slice(0, 2));     // a copy
console.log(seats.splice(1, 1));    // removes A2
console.log(seats);
```

```output
true
2
-1
[ 'A1', 'A2' ]
[ 'A2' ]
[ 'A1', 'A3', 'A4' ]
```

## Watch out · সাবধান

<div lang="en">

- The first item is `list[0]`, not `list[1]`.
- `indexOf` returns `-1` when nothing is found, and `-1` is truthy. For yes or no, use `includes`.

</div>

<div lang="bn">

- প্রথম জিনিসটা `list[0]`, `list[1]` নয়।
- না পেলে `indexOf` দেয় `-1`, আর `-1` হলো truthy। শুধু আছে কি নেই জানতে `includes` ব্যবহার করুন।

</div>

## Mission · মিশন

<div lang="en">

Start with `["Rahima", "Kamal", "Nasrin"]`. Kamal cancels. Joy joins at the end. Print each passenger with a seat number starting at 1. Tip: `entries()` gives the index and the value together.

</div>

<div lang="bn">

শুরু করুন `["Rahima", "Kamal", "Nasrin"]` দিয়ে। কামাল টিকিট বাতিল করল। শেষে জয় যোগ হলো। প্রত্যেক যাত্রীকে ১ থেকে শুরু করে সিট নম্বরসহ ছাপুন। ইঙ্গিত: `entries()` index আর মান একসঙ্গে দেয়।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const list = ["Rahima", "Kamal", "Nasrin"];
list.splice(list.indexOf("Kamal"), 1);
list.push("Joy");

for (const [index, name] of list.entries()) {
  console.log(index + 1, name);
}
```

```output
1 Rahima
2 Nasrin
3 Joy
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** An array has 400 items. What is the last index?

</div>

<div lang="bn">

**১.** একটা array-তে ৪০০টা জিনিস। শেষ index কত?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

399, because counting starts at 0.

</div>

<div lang="bn">

399, কারণ গোনা শুরু হয় 0 থেকে।

</div>

</details>

<div lang="en">

**2.** Which one changes the original, `slice` or `splice`?

</div>

<div lang="bn">

**২.** কোনটা আসল array বদলে দেয়, `slice` নাকি `splice`?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`splice`.

</div>

<div lang="bn">

`splice`।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The list is saved. Mitu reads it back and frowns. "Rahima" appears twice. Which Rahima paid?

</div>

<div lang="bn">

তালিকা বেঁচে গেল। মিতু আবার পড়তে গিয়ে ভুরু কুঁচকাল। "রহিমা" দুইবার। টাকা দিয়েছে কোন রহিমা?

</div>

---

[← Day 7 · দিন ৭](day-07.md) | [All days · সব দিন](../README.md) | [Day 9 · দিন ৯ →](day-09.md)
