// Turns lessons/*.md into lessons.js (used by index.html) and refreshes the
// lesson table in README.md. Run it after editing a lesson: node tools/build.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8").replace(/\r/g, "");
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// "English · বাংলা" becomes two parts, so the language switch can hide either one.
function bilingual(text) {
  const [en, bn] = text.split(" · ");
  if (!bn) return inline(text);
  return `<span lang="en">${inline(en)}</span><span class="dot"> · </span><span lang="bn">${inline(bn)}</span>`;
}

function link(href) {
  const day = href.match(/^day-(\d+)\.md$/);
  if (day) return `#day-${Number(day[1])}`;
  if (href.startsWith("../README")) return "#home";
  return href.replace(/^\.\.\//, "");
}

function inline(text) {
  return text
    .split(/(`[^`]+`)/)
    .map((part) => {
      if (/^`[^`]+`$/.test(part)) return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      return escapeHtml(part)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/!?\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${link(href)}">${label}</a>`);
    })
    // Bold may wrap a link or code, which leaves its stars in separate parts.
    .join("")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/&lt;br&gt;/g, "<br>");
}

const TOKENS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|&lt;!--[\s\S]*?--&gt;)|(`(?:\\.|[^`\\])*`|&quot;(?:\\.|(?!&quot;)[^\\\n])*&quot;|'(?:\\.|[^'\\\n])*')|\b(const|let|var|function|return|if|else|for|of|in|while|do|switch|case|break|continue|default|new|class|extends|super|this|import|export|from|async|await|try|catch|finally|throw|typeof|instanceof|delete|yield|null|undefined|true|false|NaN|static|get|set)\b|\b(\d[\d_]*(?:\.\d+)?)\b/g;
function highlight(code) {
  return escapeHtml(code).replace(TOKENS, (all, comment, string, keyword) => {
    const kind = comment ? "c" : string ? "s" : keyword ? "k" : "n";
    return `<i class="${kind}">${all}</i>`;
  });
}

function codeBlock(info, code) {
  const [language, ...tags] = info.split(" ");
  if (language === "mermaid") return `<figure class="diagram"><pre class="mermaid">${escapeHtml(code)}</pre></figure>`;
  if (language === "output") {
    return `<div class="output"><b>${bilingual("Output · ফলাফল")}</b><pre>${escapeHtml(code)}</pre></div>`;
  }
  const canRun = !tags.includes("norun") && !tags.includes("node");
  const edit = canRun ? ' contenteditable="plaintext-only" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Code, editable"' : "";
  const button = canRun ? '<button class="run" type="button">Run</button>' : "";
  const note = tags.includes("node") ? " · Node.js" : "";
  return `<div class="code" data-language="${language}"><header><span>${language}${note}</span>${button}</header><pre><code${edit}>${highlight(code)}</code></pre></div>`;
}

function toHtml(markdown) {
  const lines = markdown.split("\n");
  const html = [];
  const cells = (row) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const takeWhile = (pattern) => {
      const taken = [];
      while (pattern.test(lines[i] ?? "")) taken.push(lines[i++]);
      i--;
      return taken;
    };

    if (line.trim() === "" || line === "---") continue;
    if (line.startsWith("```")) {
      const code = [];
      while (lines[++i] !== "```") {
        if (lines[i] === undefined) throw new Error("A code block is never closed");
        code.push(lines[i]);
      }
      html.push(codeBlock(line.slice(3), code.join("\n")));
    } else if (/^<\/?(div|details)/.test(line)) html.push(line);
    else if (line.startsWith("<summary>")) html.push(`<summary>${bilingual(line.replace(/<\/?summary>/g, ""))}</summary>`);
    else if (line.startsWith("## ")) html.push(`<h2>${bilingual(line.slice(3))}</h2>`);
    else if (line.startsWith("| ")) {
      const [head, , ...body] = takeWhile(/^\|/);
      html.push(`<div class="table"><table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (line.startsWith("- ")) html.push(`<ul>${takeWhile(/^- /).map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`);
    else if (/^\d+\. /.test(line)) html.push(`<ol>${takeWhile(/^\d+\. /).map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`);
    else html.push(`<p>${inline(line)}</p>`);
  }
  return html.join("\n");
}

const lessons = readdirSync(new URL("lessons/", root))
  .filter((f) => /^day-\d+\.md$/.test(f))
  .sort()
  .map((file) => {
    const text = read(`lessons/${file}`);
    const [, day, en, bn] = text.match(/^# Day (\d+): (.+) · দিন [০-৯]+: (.+)$/m);
    const goal = (word) => inline(text.match(new RegExp(`^\\*\\*${word}:\\*\\* (.+)$`, "m"))[1]);
    // The page draws its own title, countdown and navigation.
    const body = text.slice(text.indexOf("\n## "), text.lastIndexOf("\n---\n"));
    return { file, day: Number(day), en, bn, goalEn: goal("Today"), goalBn: goal("আজ"), html: toHtml(body) };
  });

writeFileSync(
  new URL("lessons.js", root),
  `// Generated by tools/build.mjs from lessons/*.md. Edit the lessons, not this file.\nwindow.LESSONS = ${JSON.stringify(lessons.map(({ file, ...rest }) => rest), null, 1).replace(/<\/script/g, "<\\/script")};\n`,
);

const ACTS = [
  [1, "Week 1: First words", "সপ্তাহ ১: প্রথম কথা"],
  [8, "Week 2: Taming data", "সপ্তাহ ২: Data-কে বশে আনা"],
  [15, "Week 3: The living page", "সপ্তাহ ৩: জীবন্ত page"],
  [22, "Week 4: Time and trust", "সপ্তাহ ৪: সময় আর বিশ্বাস"],
];
const plain = (html) => html.replace(/<code>(.*?)<\/code>/g, "`$1`").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const table = lessons.map(({ file, day, en, bn, goalEn, goalBn }) => {
  const act = ACTS.find(([first]) => first === day);
  const heading = act ? `\n### ${act[1]} · ${act[2]}\n\n| Day | Episode · পর্ব | You learn · যা শিখবেন |\n| --- | --- | --- |\n` : "";
  return `${heading}| ${day} | [${en}<br>${bn}](lessons/${file}) | ${plain(goalEn)}<br>${plain(goalBn)} |`;
}).join("\n");
const readme = read("README.md").replace(/(<!-- lessons:start -->)[\s\S]*(<!-- lessons:end -->)/, (_, a, b) => `${a}\n${table}\n\n${b}`);
writeFileSync(new URL("README.md", root), readme);
console.log(`Built ${lessons.length} lessons`);
