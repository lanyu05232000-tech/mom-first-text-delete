// One mom's-first-text one-liner (113 characters, 22 words): a group-chat blood-test leak followed by a delete-key panic. A tiny Node program writes it to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Hi sweetie, it's Mom! Ignore Dad's blood test results, that was for the group chat. Also, how do I delete a text?";
try { mkdirSync("/output", { recursive: true }); writeFileSync("/output/entry.txt", line); } catch {}
console.log(line);
