type order_size = "small" | "big";
type order_item = "triangle" | "square";
type order_what = `a ${order_size} ${order_item}`;

let order_one: order_what = "a small triangle";
let order_two: order_what = "a big square";
let order_three: order_what = "a middle square"; // error

console.log(order_one);
console.log(order_two);
console.log(order_three);