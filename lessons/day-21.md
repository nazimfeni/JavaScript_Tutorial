# Day 21: Would You Let Your Mother Use It? · দিন ২১: নিজের মাকে ব্যবহার করতে দেবে?

**10 days to Eid night · ঈদের রাতের ১০ দিন বাকি**

<div lang="en">

**Today:** Week 3 review, and a seat booking app in the browser

</div>

<div lang="bn">

**আজ:** সপ্তাহ ৩-এর রিভিউ, আর browser-এ সিট বুকিং app

</div>

## Story · গল্প

<div lang="en">

Mitu takes the message literally. She calls home.

"Amma, open this link. Book a seat. I will not help you."

Silence on the phone. Then: "Which one is empty? They all look the same." A pause. "I pressed it. Did it work?" A pause. "Oh, I closed it by mistake. Is it gone?"

Mitu writes down three sentences. Not one of them is about code. By evening, free seats look free, every press gets an answer, and nothing is lost when the page closes.

She calls again. Forty seconds later her mother says, "Seat B3. By the window. When are you coming home?"

</div>

<div lang="bn">

মিতু কথাটা আক্ষরিক অর্থেই নিল। বাড়িতে ফোন করল।

"আম্মা, এই লিংকটা খোলো। একটা সিট বুক করো। আমি কিন্তু সাহায্য করব না।"

ফোনে নীরবতা। তারপর, "খালি কোনটা? সব তো একই রকম লাগে।" একটু থেমে, "চাপ দিলাম। হয়েছে?" আবার থেমে, "এই যাহ্, ভুলে বন্ধ করে ফেললাম। সব গেল নাকি?"

মিতু তিনটা বাক্য লিখে রাখল। একটাও code নিয়ে নয়। সন্ধ্যার মধ্যে খালি সিট দেখতে খালি, প্রতিটা চাপের একটা উত্তর আছে, আর page বন্ধ হলেও কিছু হারায় না।

সে আবার ফোন করল। চল্লিশ সেকেন্ড পর মা বললেন, "সিট B3। জানালার পাশে। তুই বাড়ি আসবি কবে?"

</div>

## One loop runs every app · সব app চলে এক চক্রে

<div lang="en">

**State** is the data the app remembers. An **event** changes the state. Then `render` draws the page from the state. Never edit the page directly in ten places. React and Vue are built on this same idea.

</div>

<div lang="bn">

**State** হলো app যে data মনে রাখে। **Event** সেই state বদলায়। তারপর `render` state দেখে page আঁকে। দশ জায়গা থেকে সরাসরি page বদলাবেন না। React আর Vue-ও এই ধারণার ওপর দাঁড়িয়ে।

</div>

```mermaid
flowchart LR
  S["State<br/>sold, picked"] --> R["render()"]
  R --> U["What people see"]
  U -->|click| E["Event handler"]
  E -->|update and save| S
```

## Build it · তৈরি করুন

```html
<div id="map"></div>
<p id="info" role="status"></p>
<button id="book">Book</button>

<script>
  const FARE = 500;
  const seatIds = ["A", "B"].flatMap((row) => [1, 2, 3, 4].map((n) => row + n));
  const state = { sold: ["A2", "B4"], picked: [] };

  const map = document.querySelector("#map");
  const info = document.querySelector("#info");
  const book = document.querySelector("#book");

  function render(message = "") {
    map.replaceChildren(...seatIds.map((id) => {
      const button = document.createElement("button");
      const sold = state.sold.includes(id);
      const picked = state.picked.includes(id);
      button.textContent = id;
      button.dataset.seat = id;
      button.disabled = sold;
      button.setAttribute("aria-pressed", picked);
      button.style.background = picked ? "gold" : sold ? "lightgray" : "white";
      return button;
    }));
    const total = state.picked.length * FARE;
    info.textContent = message || `Chosen: ${state.picked.join(", ") || "none"} | ${total} taka`;
    book.disabled = state.picked.length === 0;
  }

  map.addEventListener("click", (event) => {
    const id = event.target.dataset.seat;
    if (!id) return;
    state.picked = state.picked.includes(id)
      ? state.picked.filter((s) => s !== id)
      : [...state.picked, id];
    render();
  });

  book.addEventListener("click", () => {
    const booked = state.picked;
    state.sold = [...state.sold, ...booked];
    state.picked = [];
    render(`Booked: ${booked.join(", ")}. Have a safe trip.`);
  });

  render();
</script>
```

<div lang="en">

The full app, with saving, validation and proper styling, is in [projects/day-21-seat-booking](../projects/day-21-seat-booking/index.html).

</div>

<div lang="bn">

Save, validation আর ঠিকঠাক সাজসহ পুরো app আছে [projects/day-21-seat-booking](../projects/day-21-seat-booking/index.html)-এ।

</div>

## Review · রিভিউ

<div lang="en">

- The DOM is a live tree, drawn from data (Day 15)
- One listener on the parent is enough (Day 16)
- Validate, and explain kindly (Day 17)
- Save as text, load with care (Day 18)
- Never hide an error (Day 19)
- One file, one job (Day 20)

</div>

<div lang="bn">

- DOM একটা জীবন্ত গাছ, আঁকা হয় data থেকে (দিন ১৫)
- Parent-এ একটা listener-ই যথেষ্ট (দিন ১৬)
- যাচাই করুন, আর ভদ্রভাবে বুঝিয়ে বলুন (দিন ১৭)
- লেখা হিসেবে save করুন, সাবধানে load করুন (দিন ১৮)
- Error কখনো লুকাবেন না (দিন ১৯)
- এক file, এক কাজ (দিন ২০)

</div>

## Mission · মিশন

<div lang="en">

Limit each person to 4 seats. A fifth press must not change the choice, and must show a message. Which part of the code has to change?

</div>

<div lang="bn">

একজন সর্বোচ্চ ৪টা সিট নিতে পারবে। পঞ্চমবার চাপলে পছন্দ বদলাবে না, একটা বার্তা দেখাবে। Code-এর কোন অংশ বদলাতে হবে?

</div>

<details>
<summary>Solution · সমাধান</summary>

```js norun
// Only the click handler changes. render() already accepts a message.
map.addEventListener("click", (event) => {
  const id = event.target.dataset.seat;
  if (!id) return;

  const isPicked = state.picked.includes(id);
  if (!isPicked && state.picked.length === 4) {
    render("You can choose up to 4 seats.");
    return;
  }
  state.picked = isPicked
    ? state.picked.filter((s) => s !== id)
    : [...state.picked, id];
  render();
});
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** Why draw from state instead of changing the page directly?

</div>

<div lang="bn">

**১.** সরাসরি page না বদলে state থেকে আঁকা হয় কেন?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

There is one source of truth, so the screen and the data cannot disagree.

</div>

<div lang="bn">

সত্যের উৎস একটাই থাকে, তাই স্ক্রিন আর data আলাদা কথা বলতে পারে না।

</div>

</details>

<div lang="en">

**2.** Two phones open this app. Do they see each other's bookings?

</div>

<div lang="bn">

**২.** দুইটা ফোনে এই app খোলা। একজনের বুকিং কি আরেকজন দেখতে পায়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. Each has its own state. That is the danger waiting on Day 27.

</div>

<div lang="bn">

না। প্রত্যেকের state আলাদা। এই বিপদটাই অপেক্ষা করছে দিন ২৭-এ।

</div>

</details>

## To be continued · চলবে

<div lang="en">

That night Mitu does not go home. The messages always come at 2:17. This time, someone will be watching the screen when Chhaya writes.

</div>

<div lang="bn">

সেই রাতে মিতু বাড়ি গেল না। বার্তাগুলো সবসময় আসে ২:১৭-তে। এবার ছায়া যখন লিখবে, স্ক্রিনের সামনে একজন জেগে থাকবে।

</div>

---

[← Day 20 · দিন ২০](day-20.md) | [All days · সব দিন](../README.md) | [Day 22 · দিন ২২ →](day-22.md)
