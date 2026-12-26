# Day 15: The Living Screen · দিন ১৫: জীবন্ত স্ক্রিন

**16 days to Eid night · ঈদের রাতের ১৬ দিন বাকি**

<div lang="en">

**Today:** The DOM: finding, changing and creating things on a page

</div>

<div lang="bn">

**আজ:** DOM: page-এর জিনিস খোঁজা, বদলানো আর নতুন করে বানানো

</div>

## Story · গল্প

<div lang="en">

A huge screen now hangs above the ghat. It shows a web page. It also shows yesterday's date.

"I have to edit the HTML by hand every time a ticket sells," the web clerk admits. "I am always four hundred tickets late."

Mitu opens the browser tools. The page is not a picture. It is a tree. Each heading, each row, each number is a living branch, and JavaScript can climb it.

She changes one branch. Above nine thousand heads, the number flickers from 400 to 399. An old man points up. "Did you see that? It is *awake*."

</div>

<div lang="bn">

ঘাটের ওপরে এখন বিশাল একটা স্ক্রিন ঝুলছে। তাতে একটা web page। আর গতকালের তারিখ।

ওয়েবসাইট দেখে যে কেরানি, সে স্বীকার করল, "প্রতিটা টিকিট বিক্রি হলে আমাকে হাতে HTML বদলাতে হয়। আমি সবসময় চারশো টিকিট পিছিয়ে থাকি।"

মিতু browser-এর tool খুলল। বুঝল, page-টা একটা ছবি নয়। একটা গাছ। প্রতিটা শিরোনাম, সারি আর সংখ্যা একেকটা জীবন্ত ডাল, আর JavaScript সেই গাছে চড়তে পারে।

সে একটা ডাল বদলাল। নয় হাজার মাথার ওপরে সংখ্যাটা ৪০০ থেকে ৩৯৯ হয়ে গেল। এক বৃদ্ধ আঙুল তুলে বললেন, "দেখলে? ওটা *জেগে* আছে।"

</div>

## The page is a tree · Page একটা গাছ

<div lang="en">

The browser turns HTML into a tree of objects called the **DOM** (Document Object Model). `document` is the root. When you change the tree, the screen changes.

</div>

<div lang="bn">

Browser HTML-কে object-এর একটা গাছে বদলে নেয়, নাম **DOM** (Document Object Model)। `document` হলো তার গোড়া। গাছ বদলালে স্ক্রিনও বদলায়।

</div>

```mermaid
flowchart TD
  D["document"] --> B["body"]
  B --> H["h1: MV Keya"]
  B --> P["p"]
  P --> S["span id=left: 400"]
  B --> U["ul id=launches"]
```

## Find, then change · আগে খুঁজুন, তারপর বদলান

<div lang="en">

`querySelector` takes a CSS selector and returns the first match, or `null`. `querySelectorAll` returns all matches. Press **Run** to see the page.

</div>

<div lang="bn">

`querySelector` একটা CSS selector নিয়ে প্রথম মিলটা দেয়, না পেলে `null`। `querySelectorAll` সব মিল দেয়। Page দেখতে **Run** চাপুন।

</div>

```html
<h1>MV Keya</h1>
<p>Seats left: <span id="left">400</span></p>

<script>
  const left = document.querySelector("#left");
  left.textContent = 399;
  left.style.fontWeight = "bold";

  const title = document.querySelector("h1");
  title.classList.add("open");
  title.dataset.launch = "keya"; // becomes data-launch="keya"
</script>
```

## Build from data · Data থেকে বানানো

<div lang="en">

Keep the truth in data and draw the page from it. A `render` function clears the old list and builds it again. `textContent` shows text as plain text, so it is safe for names that people type.

</div>

<div lang="bn">

আসল তথ্য রাখুন data-তে, আর page আঁকুন সেই data থেকে। `render` function পুরোনো তালিকা মুছে নতুন করে বানায়। `textContent` লেখাকে শুধু লেখা হিসেবেই দেখায়, তাই মানুষের টাইপ করা নামের জন্য এটা নিরাপদ।

</div>

```html
<ul id="launches"></ul>

<script>
  const launches = [
    { name: "MV Keya", left: 2 },
    { name: "MV Shurma", left: 0 },
    { name: "MV Jamuna", left: 57 },
  ];

  function render(list) {
    const items = list.map(({ name, left }) => {
      const li = document.createElement("li");
      li.textContent = left > 0 ? `${name}: ${left} left` : `${name}: SOLD OUT`;
      if (left === 0) li.style.color = "crimson";
      return li;
    });
    document.querySelector("#launches").replaceChildren(...items);
  }

  render(launches);
</script>
```

## Watch out · সাবধান

<div lang="en">

- `Cannot set properties of null` usually means the script ran before the element existed, or the selector is misspelled. Use `<script type="module">` or put the script at the end of `body`.
- Never put a user's text into `innerHTML`. Day 28 shows the damage.

</div>

<div lang="bn">

- `Cannot set properties of null` মানে সাধারণত element তৈরি হওয়ার আগেই script চলেছে, অথবা selector-এ বানান ভুল। `<script type="module">` ব্যবহার করুন, অথবা script `body`-র শেষে রাখুন।
- মানুষের টাইপ করা লেখা কখনো `innerHTML`-এ দেবেন না। ক্ষতিটা দিন ২৮-এ দেখবেন।

</div>

## Mission · মিশন

<div lang="en">

Draw a row of 5 seat buttons, A1 to A5, from an array. Sold seats must be `disabled`.

</div>

<div lang="bn">

একটা array থেকে A1 থেকে A5, পাঁচটা সিটের button বানান। বিক্রি হওয়া সিট `disabled` থাকবে।

</div>

<details>
<summary>Solution · সমাধান</summary>

```html
<div id="row"></div>

<script>
  const sold = ["A2", "A5"];
  const buttons = ["A1", "A2", "A3", "A4", "A5"].map((id) => {
    const button = document.createElement("button");
    button.textContent = id;
    button.disabled = sold.includes(id);
    return button;
  });
  document.querySelector("#row").append(...buttons);
</script>
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Is the DOM the same as your HTML file?

</div>

<div lang="bn">

**১.** DOM আর HTML file কি একই জিনিস?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. HTML is the plan. The DOM is the live tree built from it, and it can change while the file stays the same.

</div>

<div lang="bn">

না। HTML হলো নকশা। DOM হলো তা থেকে তৈরি জীবন্ত গাছ। File না বদলালেও DOM বদলাতে পারে।

</div>

</details>

<div lang="en">

**2.** What does `querySelector` return when nothing matches?

</div>

<div lang="bn">

**২.** কিছু না মিললে `querySelector` কী দেয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

`null`.

</div>

<div lang="bn">

`null`।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The crowd starts to trust the screen. Then someone presses BUY. Nothing happens. So they press it again. And again.

</div>

<div lang="bn">

ভিড় স্ক্রিনটাকে বিশ্বাস করতে শুরু করল। তারপর একজন BUY চাপল। কিছু হলো না। তাই আবার চাপল। আবার।

</div>

---

[← Day 14 · দিন ১৪](day-14.md) | [All days · সব দিন](../README.md) | [Day 16 · দিন ১৬ →](day-16.md)
