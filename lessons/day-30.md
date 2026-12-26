# Day 30: Eid Night · দিন ৩০: ঈদের রাত

**1 day to Eid night · ঈদের রাতের ১ দিন বাকি**

<div lang="en">

**Today:** The capstone: page, server and tests working as one

</div>

<div lang="bn">

**আজ:** শেষ প্রজেক্ট: page, server আর test একসঙ্গে

</div>

## Story · গল্প

<div lang="en">

Fifty thousand people. The river is lights from bank to bank.

8:00 PM. Four hundred requests a second. The board holds.

8:40. Counter 6 loses power. The bookings do not. They live in the middle now.

9:15. Two families, two counters, one second, one seat: C4. Mitu stops breathing. One screen turns green. The other says, *"This seat was just taken. These two are side by side."* The second family laughs and takes them.

11:58. The last launch pulls away. On the upper deck an old woman sits in seat 400 and waves at nobody, at everybody.

2:17 AM. The office is silent. Mitu, Farida Apa, Anis, Bablu with six cups of tea, and the owner of the company, who has sent no one home and gone nowhere himself, all watch the screen.

**Seats: 400. Tickets: 400. The count is right. Goodnight. — Chhaya**

Nobody speaks. Then Anis reaches over and, very gently, clears the interval.

</div>

<div lang="bn">

পঞ্চাশ হাজার মানুষ। নদীর এপার থেকে ওপার শুধু আলো।

রাত ৮:০০। সেকেন্ডে চারশো request। বোর্ড টিকে আছে।

৮:৪০। ৬ নম্বর কাউন্টারের বিদ্যুৎ গেল। বুকিং গেল না। সেগুলো এখন মাঝখানে থাকে।

৯:১৫। দুই পরিবার, দুই কাউন্টার, এক সেকেন্ড, এক সিট: C4। মিতুর নিঃশ্বাস বন্ধ। একটা স্ক্রিন সবুজ হলো। অন্যটা বলল, *"এই সিটটা এইমাত্র নেওয়া হয়েছে। পাশাপাশি এই দুইটা খালি আছে।"* দ্বিতীয় পরিবার হেসে সেই দুইটাই নিল।

১১:৫৮। শেষ লঞ্চ ঘাট ছাড়ল। ওপরের ডেকে ৪০০ নম্বর সিটে বসে এক বৃদ্ধা হাত নাড়ছেন, বিশেষ কাউকে নয়, সবাইকে।

রাত ২:১৭। অফিস নিঝুম। মিতু, ফরিদা আপা, আনিস, ছয় কাপ চা হাতে বাবলু, আর কোম্পানির মালিক, যিনি নিজেও আজ বাড়ি যাননি, সবাই স্ক্রিনের দিকে তাকিয়ে।

**সিট: ৪০০। টিকিট: ৪০০। হিসাব মিলেছে। শুভরাত্রি। — ছায়া**

কেউ কথা বলল না। তারপর আনিস হাত বাড়িয়ে, খুব আলতো করে, interval-টা থামিয়ে দিলেন।

</div>

## The whole ship · পুরো জাহাজ

<div lang="en">

Everything from the last thirty days has a place here.

</div>

<div lang="bn">

গত ত্রিশ দিনের সবকিছুর এখানে একটা জায়গা আছে।

</div>

```mermaid
flowchart LR
  subgraph Browser
    UI["app.js<br/>state, render, events<br/>Days 15 to 21"]
  end
  subgraph Server
    API["server.mjs<br/>HTTP and validation<br/>Days 24 and 29"]
    ST["store.mjs<br/>class, Map, no gap<br/>Days 25 to 27"]
    API --> ST
  end
  T["store.test.mjs<br/>Day 28"] -.-> ST
  UI -->|fetch| API
  API -->|JSON| UI
```

<div lang="en">

From the course folder:

1. Run the tests: `node --test projects/day-30-eid-night/`
2. Start the server: `node projects/day-30-eid-night/server.mjs`
3. Open `http://localhost:3000` in **two** windows, and try to buy the same seat in both.

Read the files in this order: [store.mjs](../projects/day-30-eid-night/store.mjs), [store.test.mjs](../projects/day-30-eid-night/store.test.mjs), [server.mjs](../projects/day-30-eid-night/server.mjs), [app.js](../projects/day-30-eid-night/public/app.js).

</div>

<div lang="bn">

Course folder থেকে:

1. Test চালান: `node --test projects/day-30-eid-night/`
2. Server চালু করুন: `node projects/day-30-eid-night/server.mjs`
3. `http://localhost:3000` **দুইটা** window-তে খুলুন, দুটো থেকেই একই সিট কেনার চেষ্টা করুন।

File-গুলো এই ক্রমে পড়ুন: [store.mjs](../projects/day-30-eid-night/store.mjs), [store.test.mjs](../projects/day-30-eid-night/store.test.mjs), [server.mjs](../projects/day-30-eid-night/server.mjs), [app.js](../projects/day-30-eid-night/public/app.js)।

</div>

## The heart of it · মূল অংশ

```js
class SeatStore {
  #sold = new Map();

  constructor(seatIds) {
    this.seatIds = seatIds;
  }
  get free() {
    return this.seatIds.filter((id) => !this.#sold.has(id));
  }
  book(seat, name) {
    if (!this.seatIds.includes(seat)) return { status: "unknown" };
    if (this.#sold.has(seat)) return { status: "taken", suggest: this.free.slice(0, 2) };
    this.#sold.set(seat, name); // check and claim, no await between
    return { status: "booked", seat };
  }
}

const store = new SeatStore(["C3", "C4", "C5", "C6"]);
console.log(store.book("C4", "Rahima"));
console.log(store.book("C4", "Nasrin"));
```

```output
{ status: 'booked', seat: 'C4' }
{ status: 'taken', suggest: [ 'C3', 'C5' ] }
```

## Watch out · সাবধান

<div lang="en">

- This server keeps bookings in memory. A real one needs a database, logins, HTTPS and backups.
- Shipping is not the end. Someone will come after you, so leave notes.

</div>

<div lang="bn">

- এই server বুকিং রাখে memory-তে। সত্যিকারের server-এ database, login, HTTPS আর backup লাগবে।
- চালু করে দেওয়াই শেষ নয়। আপনার পরেও কেউ আসবে, তার জন্য নোট রেখে যান।

</div>

## Mission · মিশন

<div lang="en">

Make the capstone yours. Choose one:

1. Cancel a booking with `DELETE`, and add a test for it.
2. Save the bookings to a JSON file so that a restart does not lose them.
3. Refresh the seat map every 5 seconds, and stop when the tab is hidden.

</div>

<div lang="bn">

প্রজেক্টটাকে নিজের করে নিন। একটা বেছে নিন:

1. `DELETE` দিয়ে বুকিং বাতিল, সঙ্গে একটা test।
2. বুকিংগুলো JSON file-এ রাখা, যাতে restart হলেও না হারায়।
3. প্রতি ৫ সেকেন্ডে সিট ম্যাপ নতুন করা, আর tab আড়ালে গেলে থামা।

</div>

<details>
<summary>Solution · সমাধান</summary>

<div lang="en">

Option 3, added to the end of `public/app.js`:

</div>

<div lang="bn">

৩ নম্বরের সমাধান, `public/app.js`-এর শেষে যোগ করুন:

</div>

```js norun
setInterval(() => {
  if (!document.hidden) loadSeats();
}, 5000);
```

</details>

## Where to go next · এরপর কোথায়

<div lang="en">

- **TypeScript**: catches Day 3's bug before the program runs
- **React or Vue**: Day 21's state and render idea, at scale
- **Express or Fastify with PostgreSQL**: Day 29, made permanent
- **Git and GitHub**: so that no Anis ever leaves without a history
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) and [javascript.info](https://javascript.info): the best references to keep open

</div>

<div lang="bn">

- **TypeScript**: দিন ৩-এর bug program চলার আগেই ধরে ফেলে
- **React বা Vue**: দিন ২১-এর state আর render ধারণার বড় রূপ
- **Express বা Fastify, সঙ্গে PostgreSQL**: দিন ২৯, এবার স্থায়ীভাবে
- **Git আর GitHub**: যাতে কোনো আনিস আর ইতিহাস না রেখে চলে না যায়
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) আর [javascript.info](https://javascript.info): হাতের কাছে রাখার মতো সেরা reference

</div>

## Quiz · কুইজ

<div lang="en">

**1.** Which day's idea makes sure that seat C4 is sold once?

</div>

<div lang="bn">

**১.** কোন দিনের ধারণা নিশ্চিত করে যে C4 একবারই বিক্রি হবে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

Day 27: check and claim with no gap, in the single place that owns the truth (Day 29).

</div>

<div lang="bn">

দিন ২৭: ফাঁক না রেখে দেখা আর দখল, আর সেটা হয় সত্যের একমাত্র জায়গায় (দিন ২৯)।

</div>

</details>

<div lang="en">

**2.** Why does the store know nothing about HTTP?

</div>

<div lang="bn">

**২.** Store কেন HTTP সম্পর্কে কিছুই জানে না?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

So it can be tested alone and reused anywhere. One file, one job (Day 20).

</div>

<div lang="bn">

যাতে আলাদা করে test করা যায়, যেকোনো জায়গায় ব্যবহার করা যায়। এক file, এক কাজ (দিন ২০)।

</div>

</details>

## The end, and a beginning · শেষ, আর একটা শুরু

<div lang="en">

A week later a schoolboy stands at the office door with a notebook under his arm. The board flickers. He looks frightened. Mitu slides the keyboard towards him. "Do not worry," she says. "First, make it speak."

</div>

<div lang="bn">

এক সপ্তাহ পর বগলে খাতা নিয়ে এক স্কুলছাত্র অফিসের দরজায়। বোর্ড কেঁপে উঠল। ছেলেটা ঘাবড়ে গেল। মিতু কিবোর্ডটা তার দিকে ঠেলে দিয়ে বলল, "ভয় নেই। আগে ওকে কথা বলাও।"

</div>

---

[← Day 29 · দিন ২৯](day-29.md) | [All days · সব দিন](../README.md)
