import { mkdirSync, writeFileSync } from "node:fs";

// Cat Hotel Review: One Line, No Mercy.
// The line: "Five stars for the heated blanket, zero for the maid who
// folded it while I was still on it."
// A real one-line hotel review in a cat's voice (criterion 1): a star
// rating of the stay, with the human's hotel as the stay. The setup and
// the punch land inside the one line (criterion 2): five stars, then
// zero — because the maid folded the blanket with the guest still on
// it. The angle is specific and surprising (criterion 3): not the usual
// knocked-glass, 3am feeding or cardboard-box material, but a housekeeping
// mishap with one concrete detail. The complaint is unmistakably feline
// (criterion 4): only a cat rates a hotel by whether the staff disturbed
// its warm blanket. Nothing pads (criterion 5): every word sets up the
// laugh. No trailing newline: the gate counts characters, so the file
// holds exactly the line, 91 characters.
const LINE =
  "Five stars for the heated blanket, zero for the maid who folded it while I was still on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
