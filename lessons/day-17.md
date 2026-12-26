# Day 17: The Passenger Aged Minus Five · দিন ১৭: মাইনাস পাঁচ বছরের যাত্রী

**14 days to Eid night · ঈদের রাতের ১৪ দিন বাকি**

<div lang="en">

**Today:** Forms: reading input, validating it, and kind error messages

</div>

<div lang="bn">

**আজ:** Form: input পড়া, যাচাই করা, আর ভদ্র error বার্তা

</div>

## Story · গল্প

<div lang="en">

"One million seats," reads Chowdhury Shaheb. For a moment his eyes shine. Then he sees the age.

Mitu wants to block everything strange. Farida Apa shakes her head and points to the queue. A farmer is typing with one finger. He has made a mistake. The screen flashes **ERROR 422** in red. He looks at his hands as if they were the problem, and leaves the line.

"A guard at the gate can shout, or can help," she says. "Both keep the wrong people out. Only one keeps the right people in."

</div>

<div lang="bn">

"দশ লাখ সিট!" চৌধুরী সাহেব পড়লেন। এক মুহূর্তের জন্য তাঁর চোখ চকচক করে উঠল। তারপর বয়সটা দেখলেন।

মিতু চায় অদ্ভুত সবকিছু আটকে দিতে। ফরিদা আপা মাথা নেড়ে লাইনের দিকে দেখালেন। একজন কৃষক এক আঙুলে টাইপ করছেন। একটা ভুল হয়ে গেছে। স্ক্রিনে লাল রঙে ভেসে উঠল **ERROR 422**। তিনি নিজের হাতের দিকে তাকালেন, যেন দোষটা হাতের। তারপর লাইন ছেড়ে চলে গেলেন।

আপা বললেন, "দরজার পাহারাদার চিৎকারও করতে পারে, সাহায্যও করতে পারে। দুটোতেই ভুল লোক বাইরে থাকে। কিন্তু সঠিক লোককে ভেতরে রাখে শুধু একটা।"

</div>

## Catch the form · Form ধরা

<div lang="en">

Submitting a form normally reloads the page. `event.preventDefault()` stops that. `FormData` collects every field that has a `name`. All values arrive as **text**.

</div>

<div lang="bn">

Form submit করলে সাধারণত page আবার load হয়। `event.preventDefault()` সেটা থামায়। যেসব field-এর `name` আছে, `FormData` সেগুলো জড়ো করে। সব মান আসে **লেখা** হিসেবে।

</div>

```mermaid
flowchart TD
  A["submit"] --> B["preventDefault"]
  B --> C["Read the fields"]
  C --> D["validate(data)"]
  D --> E{"Any errors?"}
  E -->|Yes| F["Show a message beside each field"]
  E -->|No| G["Book the seat"]
```

## Rules in one pure function · সব নিয়ম এক function-এ

<div lang="en">

Keep the rules away from the page. Then you can test them alone, and reuse them on the server.

</div>

<div lang="bn">

নিয়মগুলো page থেকে আলাদা রাখুন। তাহলে আলাদা করে পরীক্ষা করা যায়, server-এও আবার ব্যবহার করা যায়।

</div>

```js
function validate({ name, age, seats }) {
  const errors = {};
  const ageNumber = Number(age);
  const seatsNumber = Number(seats);

  if (name.trim().length < 2) errors.name = "Please write your name.";
  if (age.trim() === "" || !Number.isInteger(ageNumber) || ageNumber < 0 || ageNumber > 120) {
    errors.age = "Age should be between 0 and 120.";
  }
  if (!Number.isInteger(seatsNumber) || seatsNumber < 1 || seatsNumber > 6) {
    errors.seats = "You can book 1 to 6 seats.";
  }
  return errors;
}

console.log(validate({ name: "asdf", age: "-5", seats: "1000000" }));
console.log(validate({ name: "Rahima", age: "34", seats: "2" }));
```

```output
{
  age: 'Age should be between 0 and 120.',
  seats: 'You can book 1 to 6 seats.'
}
{}
```

## The whole form · পুরো form

```html
<form id="booking" novalidate>
  <p><label>Name <input name="name"></label> <small data-error="name"></small></p>
  <p><label>Seats <input name="seats" inputmode="numeric"></label> <small data-error="seats"></small></p>
  <button>Book</button>
</form>
<p id="result" role="status"></p>

<script>
  const form = document.querySelector("#booking");

  function validate({ name, seats }) {
    const errors = {};
    const n = Number(seats);
    if (name.trim().length < 2) errors.name = "Please write your name.";
    if (!Number.isInteger(n) || n < 1 || n > 6) errors.seats = "Choose 1 to 6 seats.";
    return errors;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const errors = validate(data);

    for (const spot of form.querySelectorAll("[data-error]")) {
      spot.textContent = errors[spot.dataset.error] ?? "";
      spot.style.color = "crimson";
    }
    const ok = Object.keys(errors).length === 0;
    document.querySelector("#result").textContent =
      ok ? `Thank you, ${data.name}. ${data.seats} seat(s) held.` : "";
  });
</script>
```

<div lang="en">

HTML can help too: `required`, `type="number"`, `min` and `max`. Use them, and still validate in JavaScript when your rules or messages need more. The example turns the built-in checks off with `novalidate`, so that you see our own messages.

</div>

<div lang="bn">

HTML নিজেও সাহায্য করে: `required`, `type="number"`, `min`, `max`। এগুলো ব্যবহার করুন, আর নিয়ম বা বার্তায় বেশি কিছু লাগলে JavaScript-এও যাচাই করুন। উদাহরণে `novalidate` দিয়ে built-in যাচাই বন্ধ রাখা হয়েছে, যাতে আমাদের নিজের বার্তাগুলো দেখা যায়।

</div>

## Watch out · সাবধান

<div lang="en">

- An input without a `name` never appears in `FormData`.
- Browser checks can be skipped by anyone. Validate on the server as well.

</div>

<div lang="bn">

- `name` ছাড়া input কখনো `FormData`-তে আসে না।
- Browser-এর যাচাই যে কেউ এড়িয়ে যেতে পারে। Server-এও যাচাই করুন।

</div>

## Mission · মিশন

<div lang="en">

Write `phoneError(phone)` that returns `""` for a valid number and a helpful sentence otherwise. The sentence must say what a correct number looks like.

</div>

<div lang="bn">

`phoneError(phone)` লিখুন। নম্বর ঠিক থাকলে `""` দেবে, নইলে একটা সাহায্য করার মতো বাক্য। বাক্যে বলা থাকবে সঠিক নম্বর দেখতে কেমন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
function phoneError(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits === "") return "Please enter your mobile number.";
  if (!/^01\d{9}$/.test(digits)) return "Use 11 digits starting with 01, like 01712345678.";
  return "";
}

console.log(phoneError("12345"));
console.log(phoneError("01712-345678") === "");
```

```output
Use 11 digits starting with 01, like 01712345678.
true
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why call `preventDefault()` on submit?

</div>

<div lang="bn">

**১.** Submit-এ `preventDefault()` কেন ডাকা হয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

To stop the browser reloading the page, so your code can handle the data.

</div>

<div lang="bn">

যাতে browser page আবার load না করে, আর আপনার code data সামলাতে পারে।

</div>

</details>

<div lang="en">

**2.** Is an empty age field caught by `Number(age) < 0`?

</div>

<div lang="bn">

**২.** বয়সের ঘর খালি থাকলে `Number(age) < 0` কি ধরতে পারে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. `Number("")` is `0`. That is why we check for an empty string separately.

</div>

<div lang="bn">

না। `Number("")` হলো `0`। তাই খালি string আলাদা করে দেখতে হয়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The farmer comes back. This time the screen says: *Use 11 digits starting with 01.* He smiles, types, and gets his seat. Then every light on the ghat goes out.

</div>

<div lang="bn">

কৃষক ফিরে এলেন। এবার স্ক্রিনে লেখা: *Use 11 digits starting with 01.* তিনি হেসে টাইপ করলেন, সিট পেলেন। আর তখনই ঘাটের সব আলো নিভে গেল।

</div>

---

[← Day 16 · দিন ১৬](day-16.md) | [All days · সব দিন](../README.md) | [Day 18 · দিন ১৮ →](day-18.md)
