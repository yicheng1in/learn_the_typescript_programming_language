// normal
let function_one = function (n: number): number { return n * n; }
// return type will inferred
let function_two = function (n: number) { return n * n; }
// using fat arrow
let function_three = (n: number): number => {return n *n; }
// fat arrow and return type inferred
let function_four =  (n: number) => { return n * n; }
// fat arrow and return type inferred and braceless
let function_five = (n: number) => n * n;

// output are same, compiler output are same

console.log(function_one(2));
console.log(function_two(2));
console.log(function_three(2));
console.log(function_four(2));
console.log(function_five(2));