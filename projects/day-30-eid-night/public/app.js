const map = document.querySelector("#map");
const form = document.querySelector("#form");
const message = document.querySelector("#message");
const submit = form.querySelector("button");

const state = { seats: [], picked: null };

function render() {
  const focused = document.activeElement?.dataset?.seat;
  map.replaceChildren(...state.seats.map(({ id, sold }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = id;
    button.dataset.seat = id;
    button.disabled = sold;
    button.setAttribute("aria-pressed", id === state.picked);
    return button;
  }));
  if (focused) map.querySelector(`[data-seat="${focused}"]`)?.focus();
}

async function loadSeats() {
  try {
    const response = await fetch("/api/seats");
    if (!response.ok) throw new Error(`Server replied ${response.status}`);
    state.seats = await response.json();
    render();
    return true;
  } catch (error) {
    console.error(error);
    message.textContent = "Cannot reach the ticket office. Please try again.";
    return false;
  }
}

map.addEventListener("click", (event) => {
  const id = event.target.dataset.seat;
  if (!id) return;
  state.picked = id === state.picked ? null : id;
  message.textContent = state.picked ? `You chose ${id}.` : "";
  render();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.picked) {
    message.textContent = "Choose a seat first.";
    return;
  }
  submit.disabled = true; // one moment, please
  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seat: state.picked, name: form.elements.name.value }),
    });
    const result = await response.json();

    if (result.status === "booked") {
      message.textContent = `Seat ${result.seat} is yours. Eid Mubarak!`;
      state.picked = null;
      form.reset();
    } else if (result.status === "taken") {
      message.textContent = result.suggest.length
        ? `${result.seat} was just taken. Free nearby: ${result.suggest.join(", ")}.`
        : "Sorry, every seat is sold.";
      state.picked = null;
    } else {
      message.textContent = result.message;
    }
    await loadSeats();
  } catch (error) {
    // The booking may or may not have reached the server, so do not claim either.
    console.error(error);
    message.textContent = "The connection broke. Check the seat map before trying again.";
  } finally {
    submit.disabled = false;
  }
});

if (await loadSeats()) message.textContent = "Choose a seat · সিট বেছে নিন";
