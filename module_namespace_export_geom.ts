/*
module geom {
    export class squar {
        constructor(public side_length: number = 0) {
            }
            the_area() {
                return Math.pow(this.side_length, 2);
            }
    }
}
*/

export const geom = { // module change to namespace change to const ... =
    squar: class {
        side_length: number; // SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript namespace declaration is not supported in strip-only mode
        constructor(side_length: number = 0) {
                this.side_length = side_length;
            }
            the_area() {
                return Math.pow(this.side_length, 2);
            }
    }
}

let square_one = new geom.squar();
console.log(square_one);
console.log(square_one.side_length);
console.log(square_one.the_area());
console.log();
let square_two = new geom.squar(2);
console.log(square_two);
console.log(square_two.side_length);
console.log(square_two.the_area());
console.log();
// import ge = geom; // can not use, cannot find namespace 'geom'
const geo = geom;

let square_three = new geo.squar(3);
console.log(square_three);
console.log(square_three.side_length);
console.log(square_three.the_area());