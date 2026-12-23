import { geom as ge } from "./module_namespace_export_geom.ts"; // connot find name 'geom'

console.log();
let square_four = new ge.squar(4);
console.log(square_four);
console.log(square_four.side_length);
console.log(square_four.the_area());
// it also run code in module_namespace_export_geom.ts