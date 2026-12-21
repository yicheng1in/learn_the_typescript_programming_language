// interface can be function
interface search_function {
    (the_source: string, sub_string: string): boolean;
}

let my_search: search_function;
my_search =  function (srce: string, sub_str: string) {
    return srce.search(sub_str) != -1;
}

console.log(my_search("world", "ld")); // ture
console.log(my_search("world", "wld")); // false