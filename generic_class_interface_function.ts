class tuple<t1, t2, t3> {
    item_one: t1;
    item_two: t2;
    item_three: t3;

    constructor(item_one: t1, item_two: t2, item_three: t3) {
        this.item_one = item_one;
        this.item_two = item_two;
        this.item_three = item_three;
    }
}

interface pa<t> {
    item_one: t;
    item_two: t;
    item_three: t;
}

let pair_to_tuple = function <t>(pa: pa<t>) {
    return new tuple(pa.item_one, pa.item_two, pa.item_three);
}

let tuple_in_use = pair_to_tuple({ item_one: "greeting", item_two: "you", item_three: "hi"});

console.log(tuple_in_use);
console.log(tuple_in_use.item_one);
console.log(tuple_in_use.item_two);
console.log(tuple_in_use.item_three);