import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: the app locks you out "for security", then sends the way back in
// to a phone number you stopped owning three years ago — security theatre
// that defeats itself. One line, 109 characters.
const ENTRY = `The app logged me out for security, then texted the reset code to the phone number I changed three years ago.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');
