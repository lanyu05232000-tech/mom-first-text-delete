// Mom Just Learned to Text: The One-Liner entry.
// The joke: her very first text leaks Dad's blood test results
// to the wrong chat, then immediately asks how to delete it.
import { mkdirSync, writeFileSync } from "node:fs";

const greeting = "Hi sweetie, it's Mom!";
const leak = "Ignore Dad's blood test results, that was for the group chat.";
const panic = "Also, how do I delete a text?";
if (greeting.length + leak.length + panic.length > 120) throw new Error("over the 120-char limit");
const line = `${greeting} ${leak} ${panic}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
