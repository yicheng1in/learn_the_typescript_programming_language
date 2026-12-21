/*
class point {
    n: number;

    constructor(n: number, public o: number = 0) {
        this.n = n;
    }

    dista(): number { return Math.sqrt(this.n * this.n + this.o * this.o); }

    static origi = new point(0, 0);
}
*/
// SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode

class point {
    n: number;
    o: number;

    constructor(n: number, o: number = 0) {
        this.n = n;
        this.o = o;
    }

    dista(): number { return Math.sqrt(this.n * this.n + this.o * this.o); }

    static origi = new point(0, 0);
}
let point_one = new point(7, 8);
let point_two = new point(34);
console.log(point_one.dista());
console.log(point_one);
console.log(point_two.dista());
console.log(point_two);
console.log();
// test use
const new_point_one = new point(2);
console.log(new_point_one.dista());
console.log(new_point_one);
const new_point_two = new point(0,3);
console.log(new_point_two.dista());
console.log(new_point_two);
const new_point_three = new point(4,5);
console.log(new_point_three.dista());
console.log(new_point_three);
console.log();
console.log(point.origi);
console.log(point.origi.n);
console.log(point.origi.dista());
console.log();