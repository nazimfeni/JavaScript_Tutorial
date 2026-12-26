# Day 24: The Weather Stops Answering · দিন ২৪: আবহাওয়া আর সাড়া দেয় না

**7 days to Eid night · ঈদের রাতের ৭ দিন বাকি**

<div lang="en">

**Today:** `async`/`await`, `fetch`, HTTP errors and retries

</div>

<div lang="bn">

**আজ:** `async`/`await`, `fetch`, HTTP error আর আবার চেষ্টা করা

</div>

## Story · গল্প

<div lang="en">

The sky is the wrong yellow. Three launches wait for one answer: *Is it safe?*

Mitu's program asks the weather service. The page says: **All safe.**

The harbour master looks at the sky, then at the page. "Your machine is lying."

Mitu opens the network tab. The service replied with **500: server error**. The program received an apology, did not read it, and told nine hundred people that everything was fine.

"No answer is not a good answer," says Farida Apa. "Until you *know* it is safe, the gate stays shut."

</div>

<div lang="bn">

আকাশের হলুদ রংটা ঠিক স্বাভাবিক নয়। তিনটা লঞ্চ একটা উত্তরের অপেক্ষায়: *নিরাপদ তো?*

মিতুর program আবহাওয়া সার্ভিসকে জিজ্ঞেস করল। Page-এ লেখা: **সব নিরাপদ।**

হারবার মাস্টার আকাশের দিকে তাকালেন, তারপর page-এর দিকে। "তোমার মেশিন মিথ্যা বলছে।"

মিতু network tab খুলল। সার্ভিস উত্তর দিয়েছে **500: server error**। Program হাতে পেয়েছিল একটা ক্ষমাপ্রার্থনা, সেটা না পড়েই নয়শো মানুষকে বলে দিয়েছে সব ঠিক আছে।

ফরিদা আপা বললেন, "উত্তর না পাওয়া মানে ভালো উত্তর নয়। নিরাপদ, এটা *জানার* আগ পর্যন্ত গেট বন্ধ।"

</div>

## Waiting, written simply · সহজ ভাষায় অপেক্ষা

<div lang="en">

`await` pauses **this function** until the promise settles. The rest of the program keeps running. An `async` function always returns a promise. Errors are caught with ordinary `try`/`catch`.

</div>

<div lang="bn">

`await` promise শেষ না হওয়া পর্যন্ত **এই function-টাকে** থামায়। বাকি program চলতে থাকে। `async` function সবসময় একটা promise দেয়। Error ধরা যায় সাধারণ `try`/`catch` দিয়ে।

</div>

```js
const wait = (ms, value) => new Promise((r) => setTimeout(r, ms, value));

async function boardPassenger(name) {
  const ticket = await wait(30, `${name}'s ticket`);
  console.log("Checked", ticket);
  return "On board";
}

console.log(await boardPassenger("Rahima"));
```

```output
Checked Rahima's ticket
On board
```

## One by one, or together · একে একে, নাকি একসঙ্গে

```js
const wait = (ms, value) => new Promise((r) => setTimeout(r, ms, value));

let start = Date.now();
await wait(100);
await wait(100); // starts only after the first ends
console.log("One by one took 190 ms or more:", Date.now() - start >= 190);

start = Date.now();
await Promise.all([wait(100), wait(100)]); // both start now
console.log("Together took under 190 ms:", Date.now() - start < 190);
```

```output
One by one took 190 ms or more: true
Together took under 190 ms: true
```

## fetch · fetch

<div lang="en">

`fetch` sends an HTTP request. It rejects only when there is **no reply at all**. A reply of 404 or 500 counts as success to `fetch`, so you must check `response.ok` yourself. That was today's bug.

</div>

<div lang="bn">

`fetch` একটা HTTP request পাঠায়। **কোনো উত্তরই না এলে** তবেই এটা reject হয়। 404 বা 500 এলেও `fetch`-এর কাছে সেটা সফল, তাই `response.ok` নিজেকেই দেখতে হয়। আজকের bug-টা ছিল এটাই।

</div>

```js norun
async function getSignal(port) {
  const response = await fetch(`/api/weather?port=${encodeURIComponent(port)}`, {
    signal: AbortSignal.timeout(5000), // give up after 5 seconds
  });
  if (!response.ok) throw new Error(`Weather service replied ${response.status}`);
  return response.json();
}
```

```mermaid
sequenceDiagram
  participant P as Page
  participant W as Weather service
  P->>W: GET /api/weather
  W-->>P: 500 Server Error
  Note over P: response.ok is false, so throw
  P->>W: Try again after a pause
  W-->>P: 200 with signal 5
  Note over P: Keep the gate shut
```

## Retry, then fail safe · আবার চেষ্টা, শেষে নিরাপদ সিদ্ধান্ত

```js
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// A pretend service: fails twice, then answers.
let calls = 0;
async function askWeather() {
  calls++;
  if (calls < 3) throw new Error("500");
  return { signal: 5 };
}

async function retry(task, times = 3, pause = 20) {
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await task();
    } catch (error) {
      console.log(`Attempt ${attempt} failed: ${error.message}`);
      if (attempt === times) throw error;
      await wait(pause * 2 ** attempt); // wait longer each time
    }
  }
}

async function canDepart() {
  try {
    const { signal } = await retry(askWeather);
    return signal < 4 ? "DEPART" : `HOLD: signal ${signal}`;
  } catch {
    return "HOLD: weather unknown"; // not knowing is not safe
  }
}

console.log(await canDepart());
```

```output
Attempt 1 failed: 500
Attempt 2 failed: 500
HOLD: signal 5
```

## Watch out · সাবধান

<div lang="en">

- Without `await` you hold the slip of paper and not the tea: `Promise { <pending> }`.
- `forEach` does not wait for async callbacks. Use `for...of` with `await`, or `Promise.all` with `map`.
- Do not blindly retry a payment. The first one may have succeeded without your knowing.

</div>

<div lang="bn">

- `await` ভুলে গেলে হাতে থাকে চিরকুট, চা নয়: `Promise { <pending> }`।
- `forEach` async callback-এর জন্য অপেক্ষা করে না। `for...of`-এর সঙ্গে `await`, অথবা `map`-এর সঙ্গে `Promise.all` ব্যবহার করুন।
- Payment চোখ বুজে আবার পাঠাবেন না। প্রথমটা হয়তো সফল হয়েছে, আপনি শুধু জানেন না।

</div>

## Mission · মিশন

<div lang="en">

Ask three ports for their signal at the same time. One of them fails. Print each port's signal, or "unknown".

</div>

<div lang="bn">

তিনটা বন্দরের সংকেত একসঙ্গে জিজ্ঞেস করুন। একটা ব্যর্থ হবে। প্রতিটা বন্দরের সংকেত ছাপুন, না পেলে "unknown"।

</div>

<details>
<summary>Solution · সমাধান</summary>

```js
const data = { Dhaka: 2, Barishal: 5 };

async function getSignal(port) {
  if (!(port in data)) throw new Error("No reply");
  return data[port];
}

const ports = ["Dhaka", "Chandpur", "Barishal"];
const results = await Promise.allSettled(ports.map(getSignal));

results.forEach((r, i) => console.log(ports[i], r.value ?? "unknown"));
```

```output
Dhaka 2
Chandpur unknown
Barishal 5
```

</details>

## Quiz · কুইজ

<div lang="en">

**1.** The server replies 404. Does `fetch` reject?

</div>

<div lang="bn">

**১.** Server উত্তর দিল 404। `fetch` কি reject করবে?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. Check `response.ok` or `response.status`.

</div>

<div lang="bn">

না। `response.ok` বা `response.status` দেখুন।

</div>

</details>

<div lang="en">

**2.** Does `await` freeze the whole page?

</div>

<div lang="bn">

**২.** `await` কি পুরো page থামিয়ে দেয়?

</div>

<details>
<summary>Answer · উত্তর</summary>

<div lang="en">

No. It pauses only its own async function.

</div>

<div lang="bn">

না। শুধু নিজের async function-টাকে থামায়।

</div>

</details>

## To be continued · চলবে

<div lang="en">

The storm turns out to be the worst of the year. Three launches ride it out, tied to the ghat, empty. The harbour master sends Mitu one word: *Thanks.* In the quiet afterwards, she opens Chhaya's code at last.

</div>

<div lang="bn">

ঝড়টা ছিল বছরের সবচেয়ে ভয়ংকর। তিনটা লঞ্চ ঘাটে বাঁধা অবস্থায়, খালি, ঝড় পার করে দিল। হারবার মাস্টার মিতুকে একটা শব্দ পাঠালেন: *ধন্যবাদ।* তারপরের নীরবতায় মিতু শেষ পর্যন্ত ছায়ার code খুলল।

</div>

---

[← Day 23 · দিন ২৩](day-23.md) | [All days · সব দিন](../README.md) | [Day 25 · দিন ২৫ →](day-25.md)
