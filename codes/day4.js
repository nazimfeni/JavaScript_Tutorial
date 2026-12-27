const signal =4

if (signal === 4) {
    console.log("CANCELLED. Stay on shore.");
}
else if (signal === 3) {
    console.log("DELAYED. Wait for news.");
}
else {
      console.log("DEPARTING.");
}  

const seatsLeft = 0;
console.log(seatsLeft > 0 ? "OPEN" : "SOLD OUT");