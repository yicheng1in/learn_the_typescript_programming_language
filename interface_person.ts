interface person {
    your_name: string;
    // optional
    how_old?: number;
    // function
    move_it(): void;
}

// implement "person" interface

// is person
let pe: person = { your_name: "alloy", move_it: () => { } };
console.log(pe);
// is person with optional
let is_person: person = { your_name: "basy", how_old: 23, move_it: () => { } };
console.log(is_person);
// not a person
let not_person: person = { your_name: "cidy", how_old: true};
console.log(not_person); // still can run