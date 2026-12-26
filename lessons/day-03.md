# Day 3: The Fifty-Thousand-Taka Ticket · দিন ৩: পঞ্চাশ হাজার টাকার টিকিট

**28 days to Eid night · ঈদের রাতের ২৮ দিন বাকি**

<div lang="en">

**Today:** Operators, type coercion, and why you should use `===`

</div>

<div lang="bn">

**আজ:** Operator, type coercion, আর কেন `===` ব্যবহার করবেন

</div>

## Story · গল্প

<div lang="en">

The father's hands shake. The fare is 500 taka. The service charge is 50. The machine printed **50050**.

"Your machine is a thief," says the clerk.

"No," says Farida Apa quietly. "It did exactly what it was told. Mitu, where does the 500 come from?"

"From a text box on the form."

"And what does a text box give you?"

Mitu goes cold. *Text.* The machine did not add two amounts of money. It glued two pieces of text together, like carriages on a train.

</div>

<div lang="bn">

বাবার হাত কাঁপছে। ভাড়া ৫০০ টাকা। সার্ভিস চার্জ ৫০। মেশিন ছেপেছে **50050**।

কেরানি বলল, "আপনাদের মেশিন চোর।"

ফরিদা আপা শান্ত গলায় বললেন, "না। ওকে যা বলা হয়েছে, ও ঠিক তাই করেছে। মিতু, ৫০০ সংখ্যাটা আসছে কোথা থেকে?"

"ফর্মের একটা text box থেকে।"

"আর text box তোমাকে কী দেয়?"

মিতুর গা ঠান্ডা হয়ে গেল। *লেখা।* মেশিন দুইটা টাকার অঙ্ক যোগ করেনি। ট্রেনের বগির মতো দুই টুকরো লেখা জুড়ে দিয়েছে।

</div>

## Plus has two jobs · যোগ চিহ্নের দুই কাজ

<div lang="en">

With two numbers, `+` adds. If either side is a string, `+` joins. JavaScript quietly converts the other side to text. This automatic conversion is called **coercion**.

</div>

<div lang="bn">

দুই পাশে সংখ্যা থাকলে `+` যোগ করে। যেকোনো এক পাশে string থাকলে `+` জোড়া লাগায়, আর অন্য পাশটাকেও চুপচাপ লেখা বানিয়ে নেয়। এই নিজে নিজে বদলে নেওয়াকে বলে **coercion**।

</div>

```js
const fareFromForm = "500";
const charge = 50;

console.log(fareFromForm + charge);         // joins text
console.log(Number(fareFromForm) + charge); // adds numbers
console.log(Number("five hundred"));        // cannot be a number
```

```output
50050
550
NaN
```

<div lang="en">

`NaN` means "not a number". It tells you a conversion failed. Check for it with `Number.isNaN(value)`.

</div>

<div lang="bn">

`NaN` মানে "not a number"। এটা বলে দেয় যে সংখ্যায় বদলানো যায়নি। পরীক্ষা করুন `Number.isNaN(value)` দিয়ে।

</div>

```mermaid
flowchart TD
  A["a + b"] --> B{"Is either side<br/>a string?"}
  B -->|Yes| C["Join as text<br/>'500' + 50 = '50050'"]
  B -->|No| D["Add as numbers<br/>500 + 50 = 550"]
```

## Everyday operators · রোজকার operator

```js
console.log(7 % 2);     // remainder
console.log(2 ** 3);    // power
let seats = 10;
seats += 5;             // same as seats = seats + 5
seats++;                // add one
console.log(seats);
console.log(0.1 + 0.2); // decimals are stored approximately
```

```output
1
8
16
0.30000000000000004
```

<div lang="en">

That last line matters for money. Store amounts as whole numbers in the smallest unit (poisha), and divide only when you show them.

</div>

<div lang="bn">

শেষ লাইনটা টাকার হিসাবে গুরুত্বপূর্ণ। টাকার অঙ্ক সবচেয়ে ছোট এককে (পয়সায়) পূর্ণসংখ্যা হিসেবে রাখুন, শুধু দেখানোর সময় ভাগ করুন।

</div>

## Two equals or three · দুই সমান, না তিন সমান

<div lang="en">

`==` converts the types before comparing. `===` compares value **and** type, with no surprises. Use `===` and `!==`.

To combine conditions, use `&&` (and), `||` (or) and `!` (not).

</div>

<div lang="bn">

`==` তুলনা করার আগে type বদলে নেয়। `===` মান **আর** type দুটোই মেলায়, তাই চমকে যাওয়ার কিছু থাকে না। `===` আর `!==` ব্যবহার করুন।

একাধিক শর্ত জুড়তে `&&` (এবং), `||` (অথবা) আর `!` (না) ব্যবহার করুন।

</div>

```js
console.log("500" == 500);
console.log("500" === 500);
console.log(0 == "");

const hasTicket = true;
const isLate = false;
console.log(hasTicket && !isLate);
```

```output
true
false
true
true
```

## Watch out · সাবধান

<div lang="en">

- Only `+` joins text. `"500" - 50` gives `450`, because minus has only one meaning. Do not rely on this. Convert first.
- `Number("")` is `0`, not `NaN`. An empty box can become a free ticket.

</div>

<div lang="bn">

- শুধু `+` লেখা জোড়া দেয়। `"500" - 50` দিলে `450` আসে, কারণ বিয়োগের একটাই মানে। তবু এর ওপর ভরসা করবেন না, আগে বদলে নিন।
- `Number("")` হলো `0`, `NaN` নয়। খালি ঘর মানে বিনা পয়সার টিকিট হয়ে যেতে পারে।

</div>

## Mission · মিশন

<div lang="en">

The form sends `"450"` as the fare and `"3"` as the number of seats. The service charge is 20 taka per seat. Print the correct total.

</div>

<div lang="bn">

ফর্ম থেকে ভাড়া আসে `"450"` আর সিট সংখ্যা `"3"`। প্রতি সিটে সার্ভিস চার্জ ২০ টাকা। সঠিক মোট টাকা ছাপুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const fare = Number("450");
const seatCount = Number("3");
const chargePerSeat = 20;

console.log((fare + chargePerSeat) * seatCount);
```

```output
1410
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What does `"5" + 3 + 2` give?

</div>

<div lang="bn">

**১.** `"5" + 3 + 2` দিলে কী আসে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`"532"`. It runs left to right: `"5" + 3` is `"53"`, and then `"532"`.

</div>

<div lang="bn">

`"532"`। বাঁ থেকে ডানে চলে: `"5" + 3` হয় `"53"`, তারপর `"532"`।

</div>

</details>

<div lang="en">

**2.** Why is `===` safer than `==`?

</div>

<div lang="bn">

**২.** `===` কেন `==`-এর চেয়ে নিরাপদ?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

It never converts types, so `0` and `""` are not treated as equal.

</div>

<div lang="bn">

এটা type বদলায় না, তাই `0` আর `""`-কে সমান ধরে না।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The father gets his money back. Outside, the wind changes. The harbour radio crackles: *storm signal rising.*

</div>

<div lang="bn">

বাবা টাকা ফেরত পেলেন। বাইরে বাতাসের দিক বদলে গেল। হারবারের রেডিও খরখর করে উঠল: *ঝড়ের সংকেত বাড়ছে।*

</div>

---

[← Day 2 · দিন ২](day-02.md) | [All days · সব দিন](../README.md) | [Day 4 · দিন ৪ →](day-04.md)
