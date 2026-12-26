const LESSONS = window.LESSONS;
const $ = (selector) => document.querySelector(selector);
const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const pair = (en, bn) => `<span lang="en">${en}</span><span class="dot"> · </span><span lang="bn">${bn}</span>`;

// ---- Saved settings (the page still works if storage is blocked) ----
const memory = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: keep going */ }
  },
};
const done = new Set(memory.get("launch-done", []));

function setLanguage(language) {
  document.body.dataset.language = language;
  document.documentElement.lang = language === "bn" ? "bn" : "en";
  for (const button of document.querySelectorAll("[data-set]")) {
    button.setAttribute("aria-pressed", button.dataset.set === language);
  }
  memory.set("launch-language", language);
}

// ---- Drawing ----
const WEEKS = [
  [1, "Week 1: First words", "সপ্তাহ ১: প্রথম কথা"],
  [8, "Week 2: Taming data", "সপ্তাহ ২: Data-কে বশে আনা"],
  [15, "Week 3: The living page", "সপ্তাহ ৩: জীবন্ত page"],
  [22, "Week 4: Time and trust", "সপ্তাহ ৪: সময় আর বিশ্বাস"],
];

function renderNav(current) {
  $("#days").innerHTML = LESSONS.map(({ day, en, bn }) => {
    const week = WEEKS.find(([first]) => first === day);
    const isDone = done.has(day);
    return `${week ? `<h2>${pair(week[1], week[2])}</h2>` : ""}
      <a href="#day-${day}" class="${isDone ? "done" : ""}" ${day === current ? 'aria-current="page"' : ""}>
        <b>${isDone ? "✓" : day}</b><span><span lang="en">${en}</span><span lang="bn">${bn}</span></span></a>`;
  }).join("");
}

function renderHome() {
  document.title = "The Last Launch: JavaScript in 30 Days";
  const next = LESSONS.find(({ day }) => !done.has(day)) ?? LESSONS[0];
  $("#main").innerHTML = `
    <section class="board">
      <div class="count">${done.size} / ${LESSONS.length} ${pair("days done", "দিন শেষ")}</div>
      <h1>${pair("JavaScript in 30 days, told as one story", "৩০ দিনে JavaScript, একটাই গল্পে")}</h1>
      <p lang="en">Eid night is thirty days away. The ticket system is broken, and someone called Chhaya keeps writing on the screen.</p>
      <p lang="bn">ঈদের রাতের ত্রিশ দিন বাকি। টিকিট সিস্টেম ভাঙা, আর ছায়া নামের কেউ একজন স্ক্রিনে লিখে চলেছে।</p>
      <a class="start" href="#day-${next.day}">${pair(`Open day ${next.day}`, `দিন ${bnNum(next.day)} খুলুন`)}</a>
    </section>
    <h2>${pair("How each day works", "প্রতিটা দিন যেভাবে চলে")}</h2>
    <ol lang="en"><li>Read the episode. The bug in the story is the topic of the day.</li><li>Run the examples, change them, and run them again.</li><li>Do the mission before you open the solution.</li><li>Answer the quiz, then mark the day as done.</li></ol>
    <ol lang="bn"><li>পর্বটা পড়ুন। গল্পের bug-টাই সেদিনের বিষয়।</li><li>উদাহরণ চালান, বদলান, আবার চালান।</li><li>সমাধান খোলার আগে নিজে মিশনটা করুন।</li><li>কুইজের উত্তর দিন, তারপর দিনটা শেষ হিসেবে চিহ্ন দিন।</li></ol>`;
}

function renderDay(lesson) {
  const { day, en, bn, goalEn, goalBn, html } = lesson;
  const left = LESSONS.length + 1 - day;
  document.title = `Day ${day}: ${en}`;
  $("#main").innerHTML = `
    <header class="board">
      <div class="count">${pair(`${left} ${left === 1 ? "day" : "days"} to Eid night`, `ঈদের রাতের ${bnNum(left)} দিন বাকি`)}</div>
      <h1>${pair(`Day ${day}: ${en}`, `দিন ${bnNum(day)}: ${bn}`)}</h1>
      <p lang="en">${goalEn}</p><p lang="bn">${goalBn}</p>
    </header>
    ${html}
    <div class="foot">
      ${day > 1 ? `<a href="#day-${day - 1}">← ${pair(`Day ${day - 1}`, `দিন ${bnNum(day - 1)}`)}</a>` : "<span></span>"}
      <button id="done" type="button"></button>
      ${day < LESSONS.length ? `<a href="#day-${day + 1}">${pair(`Day ${day + 1}`, `দিন ${bnNum(day + 1)}`)} →</a>` : "<span></span>"}
    </div>`;

  // Give the story and the warnings their own look.
  for (const heading of document.querySelectorAll("#main > h2")) {
    const title = heading.querySelector("[lang=en]")?.textContent;
    const look = { Story: "story", "To be continued": "story", "The end, and a beginning": "story", "Watch out": "caution" }[title];
    if (!look) continue;
    const box = document.createElement("div");
    box.className = look;
    while (heading.nextElementSibling?.matches("div[lang]")) box.append(heading.nextElementSibling);
    heading.after(box);
  }

  const button = $("#done");
  const label = () => { button.innerHTML = done.has(day) ? pair("Done ✓", "শেষ ✓") : pair("Mark day as done", "দিনটা শেষ করেছি"); };
  label();
  button.addEventListener("click", () => {
    if (!done.delete(day)) done.add(day);
    memory.set("launch-done", [...done]);
    label();
    renderNav(day);
  });
  drawDiagrams();
}

// ---- Diagrams (without internet, the diagram source stays readable) ----
let mermaid;
async function drawDiagrams() {
  try {
    if (!mermaid) {
      mermaid = (await import("https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs")).default;
      const dark = matchMedia("(prefers-color-scheme: dark)").matches;
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        fontFamily: '"Hind Siliguri", "Nirmala UI", sans-serif',
        themeVariables: dark
          ? { darkMode: true, background: "#11262c", primaryColor: "#17414b", primaryTextColor: "#e3ebe9", primaryBorderColor: "#7fcfdb", lineColor: "#9db2b4", textColor: "#e3ebe9", secondaryColor: "#33290f", tertiaryColor: "#0f2f37", noteBkgColor: "#33290f", noteTextColor: "#e3ebe9" }
          : { primaryColor: "#dfeeee", primaryTextColor: "#14272c", primaryBorderColor: "#0b5563", lineColor: "#52686c", secondaryColor: "#fff3d6", tertiaryColor: "#eef4f3", noteBkgColor: "#fff3d6", noteTextColor: "#14272c" },
      });
    }
    await document.fonts.ready; // measure the text in its final font
    await mermaid.run({ nodes: document.querySelectorAll(".mermaid:not([data-processed])") });
  } catch (error) {
    console.warn("Diagrams could not be drawn", error);
  }
}

// ---- Running examples ----
// JavaScript runs in a worker, so an endless loop cannot freeze the page.
function workerMain() {
  const show = (value, inside = false, seen = []) => {
    if (typeof value === "string") return inside ? `'${value}'` : value;
    if (typeof value === "function") return value.name ? `[Function: ${value.name}]` : "[Function (anonymous)]";
    if (Object.is(value, -0)) return "-0";
    if (typeof value === "bigint") return `${value}n`;
    if (typeof value !== "object" || value === null) return String(value);
    if (seen.includes(value)) return "[Circular]";
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (value instanceof Date) return value.toISOString();
    if (value instanceof Promise) return "Promise { ... }";
    const next = [...seen, value];
    const each = (item) => show(item, true, next);
    const wrap = (open, parts, close) => {
      if (!parts.length) return open + close;
      const line = `${open} ${parts.join(", ")} ${close}`;
      return line.length <= 76 ? line : `${open}\n  ${parts.join(",\n").replace(/\n/g, "\n  ")}\n${close}`;
    };
    if (Array.isArray(value)) return wrap("[", Array.from(value, each), "]");
    if (value instanceof Set) return wrap(`Set(${value.size}) {`, [...value].map(each), "}");
    if (value instanceof Map) return wrap(`Map(${value.size}) {`, [...value].map(([k, v]) => `${each(k)} => ${each(v)}`), "}");
    const name = value.constructor && value.constructor !== Object ? `${value.constructor.name} ` : "";
    return wrap(`${name}{`, Object.entries(value).map(([k, v]) => `${/^[\w$]+$/.test(k) ? k : `'${k}'`}: ${each(v)}`), "}");
  };
  const print = (...values) => postMessage(values.map((v) => show(v)).join(" "));
  for (const method of ["log", "info", "warn", "error", "debug", "table"]) console[method] = print;
  self.addEventListener("unhandledrejection", (event) => {
    event.preventDefault();
    print(`Uncaught ${show(event.reason)}`);
  });
}

let worker;
function runJavaScript(code, box) {
  worker?.terminate();
  const pre = document.createElement("pre");
  box.append(pre);
  const print = (text) => { pre.textContent += `${text}\n`; };
  const source = `(${workerMain})();\n(async () => { "use strict";\n${code}\n})();`;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const mine = worker = new Worker(url);
  mine.onmessage = (event) => print(event.data);
  mine.onerror = (event) => { event.preventDefault(); print(event.message); };
  setTimeout(() => {
    mine.terminate();
    URL.revokeObjectURL(url);
    if (!pre.textContent) print("(Nothing was printed in 5 seconds. Is there an endless loop?)");
  }, 5000);
}

function runHtml(code, box) {
  const frame = document.createElement("iframe");
  frame.title = "Result of the example";
  frame.sandbox = "allow-scripts"; // no access to this page or its storage
  frame.srcdoc = `<!DOCTYPE html><meta charset="utf-8"><style>body{font:16px/1.6 system-ui,"Nirmala UI",sans-serif;padding:.5rem 1rem;color:#14272c}button,input{font:inherit;padding:.3rem .7rem;margin:.15rem}</style>${code}`;
  box.append(frame);
}

$("#main").addEventListener("click", (event) => {
  const button = event.target.closest(".run");
  if (!button) return;
  const block = button.closest(".code");
  if (block.nextElementSibling?.matches(".result")) block.nextElementSibling.remove();
  const box = document.createElement("div");
  box.className = "result";
  box.setAttribute("role", "status");
  box.innerHTML = `<b>${pair("Your result", "আপনার ফলাফল")}</b>`;
  block.after(box);
  const code = block.querySelector("code").innerText;
  if (block.dataset.language === "html") runHtml(code, box);
  else runJavaScript(code, box);
});

// ---- Moving around ----
function closeMenu() {
  $("#days").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
}
function route() {
  const day = Number(location.hash.match(/^#day-(\d+)$/)?.[1]);
  const lesson = LESSONS.find((l) => l.day === day);
  renderNav(lesson?.day);
  if (lesson) renderDay(lesson);
  else renderHome();
  closeMenu();
  scrollTo(0, 0);
  $("#days [aria-current]")?.scrollIntoView({ block: "nearest" });
}
$("#menu").addEventListener("click", () => {
  const open = $("#days").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", open);
});
$(".languages").addEventListener("click", (event) => {
  if (event.target.dataset.set) setLanguage(event.target.dataset.set);
});
addEventListener("hashchange", () => { route(); $("#main").focus({ preventScroll: true }); });

const savedLanguage = memory.get("launch-language", "both");
setLanguage(["en", "bn", "both"].includes(savedLanguage) ? savedLanguage : "both");
route();
