interface person {
    your_name: string;
    // optional
    how_old?: number;
    // function
    move_it(): void;
}

class point_person implements person {
    your_name: string // error, no initializer
    move_it() {}
}