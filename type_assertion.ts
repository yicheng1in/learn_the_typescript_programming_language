// can not pass
let fo = {};
fo.ba = 234;
fo.bax = "greet hi";

// pass
interface fooo {
    ba: number;
    bax: string;
}

let fo_two = {} as fooo; // type assertion
fo_two.ba = 234;
fo_two.bax = "greet hi";