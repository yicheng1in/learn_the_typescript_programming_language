type right_now =
    | {type: "load" }
    | {type: "yes", quantity: number }
    | {type: "problem", news: string };

declare const right_here: right_now; // only declare, but there is no actual varible
if (right_here.type === "yes") {
    console.log(right_here.quantity);
} else if (right_here.type === "problem") {
    console.error(right_here.news);
}