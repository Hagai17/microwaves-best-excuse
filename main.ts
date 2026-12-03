// The Microwave's Best Excuse — entry program.
// Writes one line (1-280 chars, single sentence) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You pressed start, I spun, I glowed, I beeped, and the soup came out cold anyway, so now we both just stand here pretending the beep meant something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
