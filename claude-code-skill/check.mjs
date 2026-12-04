// Checks the skill file and an example commit message against its rules.
//   node check.mjs
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("./commit-msg/SKILL.md", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const lines = skill.trimEnd().split("\n");
console.log("skill lines:", lines.length);
const m = skill.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/);
console.log("frontmatter ok:", !!m, "| name:", m?.[1], "| description length:", m?.[2].length);

const msg = [
  "Add retry to the payment webhook",
  "",
  "Stripe sometimes sends the event twice, so a retry",
  "must not charge the card again.",
  "",
  "#123",
].join("\n");
const l = msg.split("\n");
console.log("first line chars:", l[0].length, "(<= 50:", l[0].length <= 50, ")");
console.log("blank second line:", l[1] === "");
console.log("ends with issue:", /#\d+$/.test(msg));
