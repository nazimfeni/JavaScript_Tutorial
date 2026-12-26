// Day 14: audit a passenger manifest.
// Run from the course folder: node projects/day-14-manifest/report.mjs
import { readFileSync } from "node:fs";

const cleanPhone = (text) => text.replace(/\D/g, "").replace(/^880/, "0");

const titleCase = (text) =>
  text
    .split(/\s+/)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

// This simple split is enough here because no field contains a comma.
function parseRow(row) {
  const [name, phone, seat] = row.split(",").map((part) => part.trim());
  return { name: titleCase(name), phone: cleanPhone(phone), seat: seat.toUpperCase() };
}

function groupBySeat(passengers) {
  return passengers.reduce((groups, passenger) => {
    (groups[passenger.seat] ??= []).push(passenger);
    return groups;
  }, {});
}

const findDuplicates = (groups) =>
  Object.entries(groups).filter(([, people]) => people.length > 1);

const csv = readFileSync(new URL("manifest.csv", import.meta.url), "utf8");
const [, ...rows] = csv.trim().split(/\r?\n/); // skip the heading row
const passengers = rows.map(parseRow);
const duplicates = findDuplicates(groupBySeat(passengers));

console.log(`Passengers: ${passengers.length}`);
console.log(`Seats sold more than once: ${duplicates.length}`);
for (const [seat, people] of duplicates) {
  console.log(`\nSeat ${seat}`);
  for (const { name, phone } of people) console.log(`  ${name.padEnd(16)} ${phone}`);
}
