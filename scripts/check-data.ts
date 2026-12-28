/** Lists open TODOs in the data file and fails on missing files or banned wording. Run: npm run check:data */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { portfolioData } from "../data/portfolioData.ts";

const root = join(import.meta.dirname, "..");
const bannedPhrases = ["final year", "final-year", "student", "aspiring", "passionate about"];
const problems: string[] = [];

function visit(value: unknown, path: string): void {
  if (typeof value === "string") {
    const isLocalFile = /^\/(images|resume|videos)\//.test(value);
    if (isLocalFile && !existsSync(join(root, "public", value))) {
      problems.push(`${path}: public${value} does not exist`);
    }
    for (const phrase of bannedPhrases) {
      if (value.toLowerCase().includes(phrase)) problems.push(`${path}: contains "${phrase}"`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => visit(item, `${path}[${index}]`));
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) visit(item, path ? `${path}.${key}` : key);
  }
}

visit(portfolioData, "");

const todos = readFileSync(join(root, "data/portfolioData.ts"), "utf8")
  .split("\n")
  .map((line, index) => ({ line: index + 1, text: line.match(/\/\/ TODO: (.*)/)?.[1] }))
  .filter((todo) => todo.text);

console.log(`Open TODOs in data/portfolioData.ts: ${todos.length}`);
for (const todo of todos) console.log(`  line ${todo.line}: ${todo.text}`);

if (problems.length > 0) {
  console.error(`\nProblems: ${problems.length}`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("\nAll referenced files exist and no banned phrase was found.");
