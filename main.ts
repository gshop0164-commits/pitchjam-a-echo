// Echo Cartographer — a one-line game pitch writer.
// Writes a four-line pitch (Name, Hook, Core loop, Why replay) to /output/entry.txt.
// The pitch must stay within 120 words / 800 characters and be plain text.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = [
  "Name: Echo Cartographer",
  "Hook: You map a dungeon you can never see, only hear.",
  "Core loop: In the first 30 seconds you clap once, listen to the echoes, and sketch the walls they reveal before the sound fades.",
  "Why replay: Every dungeon is generated from a new soundscape — dripping caves, humming ruins, whispering forests — and your sketch accuracy unlocks new echo tools, so no two maps ever sound alike.",
].join("\n");

// Guard: the gate requires exactly four lines and 1–800 characters.
if (PITCH.split("\n").length !== 4 || PITCH.length < 1 || PITCH.length > 800) {
  throw new Error(`Pitch violates the gate: ${PITCH.split("\n").length} lines, ${PITCH.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${PITCH.length} characters)`);
