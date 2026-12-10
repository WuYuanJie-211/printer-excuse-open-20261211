import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Every Epson LED is blinking in Morse code, the spooler lists 104 documents queued since 2023, and the tray rejected legal paper out of spite.";

if (excuse.length === 0 || excuse.length > 160) {
  throw new Error(`Entry must be 1-160 characters; got ${excuse.length}.`);
}

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");
chmodSync(outputPath, 0o644);
