let many_number: Array<number> = [0, 1, 2, 3, 4];
let more_many_number: ReadonlyArray<number> = many_number;

more_many_number[5] = 5; // read-onlt

console.log(many_number);
console.log(more_many_number);

more_many_number.push(5); // cannot push

console.log(many_number);
console.log(more_many_number);

more_many_number.length = 3; // length is read-only

console.log(many_number);
console.log(more_many_number);

many_number = more_many_number; // cannot mutating

console.log(many_number);
console.log(more_many_number);