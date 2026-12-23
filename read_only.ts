interface person {
    readonly your_name: string;
    readonly your_age: number;
}

var person_one: person = { your_name: "yi-cheng", your_age: 23 };
console.log(person_one);
console.log(person_one.your_name);
console.log(person_one.your_age);

person_one.your_age = 24; // read-only, runnable in node "eg.ts"

console.log(person_one);
console.log(person_one.your_name);
console.log(person_one.your_age); // still output 24 anyway

var person_two = { your_name: "known", your_age: 41};
var person_three: person = person_two; // fine

console.log(person_two);
console.log(person_three);

person_three.your_age = 45; // read-only, runnable in node "eg.ts"

console.log(person_two);
console.log(person_three);

person_two.your_age = 53; // will change person_three.your_age

console.log(person_two);
console.log(person_three);