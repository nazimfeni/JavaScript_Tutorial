const queue = ["Rahima", "Kamal"];
queue.push("Rahima");        // add at the end
queue.unshift("Captain");    // add at the start
console.log(queue);

console.log(queue.shift());  // remove the first
console.log(queue.pop());    // remove the last
console.log(queue);