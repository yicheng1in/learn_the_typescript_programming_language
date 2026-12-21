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

    constructor(n: number, o: number, p: number = 0) {
        super(n, o);
        this.p = p;
    }

    dista(): number {
        let di = super.dista();
        return Math.sqrt(di * di + this.p * this.p);
    }
}

const point_one = new point_three_dimension(1, 2, 3);
console.log(point_one);
console.log(point_one.dista());