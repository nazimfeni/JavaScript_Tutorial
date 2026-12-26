// Runs every ```js example in lessons/ and compares what it prints
// with the ```output block that follows it.
//
// Fence tags: "js" runs anywhere, "js node" runs in Node.js only,
// "norun" is a fragment that is never run, "nocheck" has no printed output here.
import { readdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { text as readAll } from "node:stream/consumers";
import { pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";

const WORKERS = 4; // some examples measure time, so do not crowd the machine
const lessons = new URL(process.argv[2] ? `file:///${process.argv[2]}/` : "../lessons/", import.meta.url);
const dir = mkdtempSync(join(tmpdir(), "lessons-"));
const jobs = [];
const problems = [];

for (const file of readdirSync(lessons).filter((f) => f.endsWith(".md")).sort()) {
  const text = readFileSync(new URL(file, lessons), "utf8").replace(/\r/g, "");
  const blocks = text.matchAll(/^```js([^\n]*)\n([\s\S]*?)^```\n(?:\n*```output\n([\s\S]*?)^```)?/gm);
  let number = 0;
  for (const [, tags, code, expected] of blocks) {
    number++;
    if (!tags.includes("norun")) {
      jobs.push({ name: `${file} example ${number}`, tags, code, expected, path: join(dir, `${jobs.length}.mjs`) });
    }
  }
}

// Each example runs in its own worker thread, which starts far faster than a new process.
async function run(path) {
  const worker = new Worker(pathToFileURL(path), { stdout: true });
  const printed = readAll(worker.stdout);
  const crash = await new Promise((resolve) => {
    const timer = setTimeout(() => {
      resolve("Stopped after 10 seconds");
      worker.terminate();
    }, 10_000);
    worker.on("error", (error) => resolve(error.stack));
    worker.on("exit", () => {
      clearTimeout(timer);
      resolve(null);
    });
  });
  return { crash, printed: (await printed).replace(/\r/g, "") };
}

async function check({ name, tags, code, expected, path }) {
  writeFileSync(path, code);
  const { crash, printed } = await run(path);
  const actual = crash ? `${printed}\n${crash}` : printed;
  const differs = !tags.includes("nocheck") && actual.trimEnd() !== (expected ?? "").trimEnd();
  if (crash || differs) {
    problems.push(`${name}\n--- printed\n${actual}\n--- expected\n${expected ?? "(no output block)"}`);
  }
}

const waiting = [...jobs];
await Promise.all(
  Array.from({ length: WORKERS }, async () => {
    while (waiting.length > 0) await check(waiting.shift());
  }),
);

rmSync(dir, { recursive: true });
for (const problem of problems) console.log(problem);
console.log(`${jobs.length} examples run, ${problems.length} failed`);
process.exitCode = problems.length ? 1 : 0;
