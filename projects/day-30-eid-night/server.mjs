// Run from the course folder: node projects/day-30-eid-night/server.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { SeatStore, seatNumbers } from "./store.mjs";

// Only these files can be requested, so no path trick can reach anything else.
const PAGES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
};
const STATUS_CODES = { booked: 201, taken: 409, invalid: 400 };
const MAX_BODY = 10_000;

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let text = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    text += chunk;
    if (text.length > MAX_BODY) throw new Error("Body too large");
  }
  return JSON.parse(text);
}

async function handle(req, res, store) {
  const { pathname } = new URL(req.url, "http://localhost");

  if (req.method === "GET" && Object.hasOwn(PAGES, pathname)) {
    const [file, type] = PAGES[pathname];
    const content = await readFile(new URL(`public/${file}`, import.meta.url));
    res.writeHead(200, { "Content-Type": type });
    return res.end(content);
  }
  if (req.method === "GET" && pathname === "/api/seats") {
    return sendJson(res, 200, store.list());
  }
  if (req.method === "POST" && pathname === "/api/bookings") {
    let data;
    try {
      data = await readJson(req);
    } catch {
      return sendJson(res, 400, { status: "invalid", message: "Please send valid JSON." });
    }
    const result = store.book(data?.seat, data?.name);
    return sendJson(res, STATUS_CODES[result.status], result);
  }
  sendJson(res, 404, { message: "Not found" });
}

export function createApp(store) {
  return createServer((req, res) => {
    handle(req, res, store).catch((error) => {
      console.error(error); // the details stay here
      if (!res.headersSent) sendJson(res, 500, { message: "Something went wrong." });
      else res.end();
    });
  });
}

// Start only when this file is run directly, not when a test imports it.
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const port = Number(process.env.PORT ?? 3000);
  createApp(new SeatStore(seatNumbers("ABCDE", 4))).listen(port, () => {
    console.log(`Eid night is open at http://localhost:${port}`);
  });
}
