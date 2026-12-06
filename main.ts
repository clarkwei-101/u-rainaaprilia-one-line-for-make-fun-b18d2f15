import fs from "node:fs"; import { mkdirSync } from "node:fs"; import path from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();

mkdirSync(dir, { recursive: true });

const text = "make.fun: one line, 280 characters or fewer, that promotes make.fun to someone who has never heard of it and makes that reader want an account.";

fs.writeFileSync(path.join(dir, "entry.txt"), text);
