class car {
    readonly who_make: string;
    readonly which_model: string;
    readonly when_year = 2026;

    constructor() {
        this.who_make = "do_not_know_make"; // can assign in constructor
        this.which_model = "do_not_know_model"; // can assign in constructor
    }
}

let car_one = new car();

console.log(car_one);