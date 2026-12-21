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

class point_three_dimension extends point {
    p: number;
    // static origi = new point_three_dimension(0, 0, 0);

    constructor(n: number, o: number, p: number = 0) {
        super(n, o);
        this.p = p;
    }

    dista(): number {
        let di = super.dista();
        return Math.sqrt(di * di + this.p * this.p);
    }
}

console.log(point_three_dimension.origi);
console.log(point_three_dimension.origi.n, point_three_dimension.origi.o, point_three_dimension.origi.p); // p is undefined, need to overwrite too
console.log(point_three_dimension.origi.dista());
const point_one = new point_three_dimension(1, 2, 3);
console.log(point_one);
console.log(point_one.n, point_one.o, point_one.p);
console.log(point_one.dista());