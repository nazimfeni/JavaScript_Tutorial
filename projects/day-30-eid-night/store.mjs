// The one place that owns the truth about seats. It knows nothing about HTTP.

export class SeatStore {
  #sold = new Map(); // seat -> name

  constructor(seatIds) {
    this.seatIds = [...seatIds];
  }

  get free() {
    return this.seatIds.filter((id) => !this.#sold.has(id));
  }

  // What a page may see: which seats are sold, never who bought them.
  list() {
    return this.seatIds.map((id) => ({ id, sold: this.#sold.has(id) }));
  }

  book(seat, name) {
    if (typeof name !== "string" || name.trim().length < 2 || name.length > 80) {
      return { status: "invalid", message: "Please give a name of 2 to 80 letters." };
    }
    if (!this.seatIds.includes(seat)) {
      return { status: "invalid", message: "There is no such seat." };
    }
    if (this.#sold.has(seat)) {
      return { status: "taken", seat, suggest: this.#nearest(seat) };
    }
    // No await between the check above and this line, so nobody can slip in.
    this.#sold.set(seat, name.trim());
    return { status: "booked", seat };
  }

  // The two free seats closest to the one that was wanted.
  #nearest(seat) {
    const wanted = this.seatIds.indexOf(seat);
    return this.free
      .toSorted((a, b) => Math.abs(this.seatIds.indexOf(a) - wanted) - Math.abs(this.seatIds.indexOf(b) - wanted))
      .slice(0, 2);
  }
}

export function* seatNumbers(rows, perRow) {
  for (const row of rows) {
    for (let n = 1; n <= perRow; n++) yield `${row}${n}`;
  }
}
