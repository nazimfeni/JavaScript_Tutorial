# Day 16: The Impatient Finger · দিন ১৬: অধৈর্য আঙুল

**15 days to Eid night · ঈদের রাতের ১৫ দিন বাকি**

<div lang="en">

**Today:** Events: listening, the event object, bubbling and delegation

</div>

<div lang="bn">

**আজ:** Event: শোনা, event object, bubbling আর delegation

</div>

## Story · গল্প

<div lang="en">

A young man at the kiosk presses BUY. The network is slow. He presses again. And five times more.

Seven tickets print. Seven charges. "I am one person!" he shouts.

"The button listened seven times," says Mitu.

"Buttons should listen," says Farida Apa. "But a good clerk, once he has heard you, raises his hand and says: *one moment, please.*"

</div>

<div lang="bn">

কিয়স্কে এক তরুণ BUY চাপল। নেটওয়ার্ক ধীর। আবার চাপল। তারপর আরও পাঁচবার।

সাতটা টিকিট বেরোল। সাতবার টাকা কাটল। সে চিৎকার করে উঠল, "আমি তো একজন মানুষ!"

মিতু বলল, "Button-টা সাতবারই শুনেছে।"

ফরিদা আপা বললেন, "Button শুনবে, সেটাই তার কাজ। কিন্তু ভালো কেরানি একবার শোনার পর হাত তুলে বলে, *একটু দাঁড়ান।*"

</div>

## Listen · শোনা

<div lang="en">

`addEventListener(type, handler)` runs your function each time the event happens. The browser passes in an **event object** with the details. Common types: `click`, `input`, `submit`, `keydown`, `change`.

</div>

<div lang="bn">

`addEventListener(type, handler)` প্রতিবার event ঘটলে আপনার function চালায়। Browser একটা **event object** দেয়, তাতে বিস্তারিত থাকে। পরিচিত type: `click`, `input`, `submit`, `keydown`, `change`।

</div>

```html
<button id="buy">BUY</button>
<p id="status">Ready</p>

<script>
  const buy = document.querySelector("#buy");
  const status = document.querySelector("#status");
  let tickets = 0;

  buy.addEventListener("click", () => {
    buy.disabled = true; // raise the hand: one moment, please
    status.textContent = "Printing...";

    setTimeout(() => {   // pretend the printer needs 1.5 seconds
      tickets++;
      status.textContent = `Tickets printed: ${tickets}`;
      buy.disabled = false;
    }, 1500);
  });
</script>
```

## Bubbling and delegation · Bubbling আর delegation

<div lang="en">

A click on a button also travels up to its parents. This is **bubbling**. So 400 seats do not need 400 listeners. Put **one** on the parent and ask which seat was touched. This is **delegation**, and it also works for seats added later.

</div>

<div lang="bn">

Button-এ click করলে সেটা তার parent-দের কাছেও উঠে যায়। একে বলে **bubbling**। তাই ৪০০ সিটের জন্য ৪০০টা listener লাগে না। Parent-এ **একটা** বসান, আর জিজ্ঞেস করুন কোন সিটে চাপ পড়েছে। এটাই **delegation**। পরে যোগ হওয়া সিটেও এটা কাজ করে।

</div>

```mermaid
flowchart BT
  A["button A2<br/>clicked here"] -->|bubbles up| B["div id=seats<br/>one listener"]
  B -->|bubbles up| C["body"]
  C -->|bubbles up| D["document"]
```

```html
<div id="seats">
  <button data-seat="A1">A1</button>
  <button data-seat="A2">A2</button>
  <button data-seat="A3">A3</button>
</div>
<p id="chosen">No seat chosen</p>

<script>
  document.querySelector("#seats").addEventListener("click", (event) => {
    const button = event.target.closest("[data-seat]");
    if (!button) return; // clicked the gap between seats

    button.classList.toggle("picked");
    button.style.background = button.classList.contains("picked") ? "gold" : "";

    const picked = [...document.querySelectorAll(".picked")].map((b) => b.dataset.seat);
    document.querySelector("#chosen").textContent = picked.join(", ") || "No seat chosen";
  });
</script>
```

## Watch out · সাবধান

<div lang="en">

- `addEventListener("click", buy())` calls `buy` immediately. Pass the function without brackets: `buy`.
- Disabling the button helps the user, but it does not protect the data. The server must also refuse duplicates (Day 29).

</div>

<div lang="bn">

- `addEventListener("click", buy())` লিখলে `buy` তখনই চলে যায়। বন্ধনী ছাড়া দিন: `buy`।
- Button বন্ধ করলে ব্যবহারকারীর সুবিধা হয়, কিন্তু data নিরাপদ হয় না। Server-কেও ডুপ্লিকেট ফেরাতে হবে (দিন ২৯)।

</div>

## Mission · মিশন

<div lang="en">

Make a counter with `+` and `−` buttons for the number of passengers. It must stay between 1 and 6. Use one listener.

</div>

<div lang="bn">

যাত্রী সংখ্যার জন্য `+` আর `−` button-ওয়ালা একটা counter বানান। সংখ্যা ১ থেকে ৬-এর মধ্যে থাকবে। Listener একটাই ব্যবহার করুন।

</div>

<details>
<summary>Solution · সমাধান</summary>

```html
<div id="stepper">
  <button data-step="-1">−</button>
  <strong id="count">1</strong>
  <button data-step="1">+</button>
</div>

<script>
  let count = 1;
  document.querySelector("#stepper").addEventListener("click", (event) => {
    const step = Number(event.target.dataset.step);
    if (!step) return;
    count = Math.min(6, Math.max(1, count + step));
    document.querySelector("#count").textContent = count;
  });
</script>
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** What is `event.target`?

</div>

<div lang="bn">

**১.** `event.target` কী?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

The exact element where the event started.

</div>

<div lang="bn">

যে element-এ event-টা শুরু হয়েছে, ঠিক সেটা।

</div>

</details>

<div lang="en">

**2.** Why is delegation useful for a seat map?

</div>

<div lang="bn">

**২.** সিট ম্যাপে delegation কেন কাজের?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

One listener serves every seat, including seats added later.

</div>

<div lang="bn">

একটা listener-ই সব সিট সামলায়, পরে যোগ হওয়াগুলোও।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The young man gets six refunds. Then the next booking arrives: name, *asdf*. Age, *-5*. Seats, *one million*.

</div>

<div lang="bn">

তরুণটা ছয়টা টিকিটের টাকা ফেরত পেল। তারপর এলো পরের বুকিং: নাম *asdf*। বয়স *-5*। সিট *দশ লাখ*।

</div>

---

[← Day 15 · দিন ১৫](day-15.md) | [All days · সব দিন](../README.md) | [Day 17 · দিন ১৭ →](day-17.md)
