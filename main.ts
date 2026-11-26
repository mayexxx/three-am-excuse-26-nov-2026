import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const scriptDirectory = new URL(".", import.meta.url);
const outputDirectory = new URL("/output/", scriptDirectory);
const outputFile = new URL("entry.txt", outputDirectory);
const text = "Transaction rejected: it is 3:14 AM, your heart rate is 110, and I refuse to let you ape into a dog coin named after a typo.";
const length = Array.from(text).length;
if (length < 1 || length > 199 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be a single line of 1 to 199 characters");
}
const expected = Buffer.from(`${text}\n`, "utf8");

await mkdir(fileURLToPath(outputDirectory), { recursive: true });
await writeFile(fileURLToPath(outputFile), expected);
if (!(await readFile(fileURLToPath(outputFile))).equals(expected)) {
  throw new Error("Written entry does not match the expected text");
}
