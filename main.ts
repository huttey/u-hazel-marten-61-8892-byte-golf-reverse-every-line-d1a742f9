import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const file = readdirSync("/input")[0];
let text = readFileSync("/input/" + file, "utf8");
if (text && !text.endsWith("\n")) text += "\n";
text = Array.from(text).reverse().join("").split("\n").reverse().join("\n");
writeFileSync("/output/" + file.replace(".in", ".out"), text);
