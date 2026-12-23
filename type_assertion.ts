// can not pass
let fo = {};
fo.ba = 234;
fo.bax = "greet hi";

console.log(fo);
console.log(fo.ba);
console.log(fo.bax);

// pass
interface fooo {
    ba: number;
    bax: string;
}

let fo_two = {} as fooo; // type assertion
fo_two.ba = 234;
fo_two.bax = "greet hi";

console.log(fo_two);
console.log(fo_two.ba);
console.log(fo_two.bax);