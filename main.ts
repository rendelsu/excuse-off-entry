import fs from "node:fs";

process.umask(0o022);

const outDir = "/output";
const outFile = outDir + "/entry.txt";
const line = "I only cleared the cache; prod introduced every request to the database at once, like a surprise party with locks.";

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outFile, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outFile, 0o644);
