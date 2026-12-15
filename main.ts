import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sheets formula that turns a 500-row invoice ledger into
// today's overdue chase list: FILTER keeps unpaid + due-before-F1
// rows, SORT orders them by due date.
const lines = [
  "Overdue list - Google Sheets",
  "F1=today (2026-12-15); paste in G2, below/right empty:",
  "=SORT(FILTER(A2:D100,D2:D100=\"Unpaid\",C2:C100<$F$1,C2:C100<>\"\"),3,TRUE)",
  "",
  "Input A1:D6:",
  "Invoice|Customer|Due|Status",
  "INV-101|Ana|2026-12-10|Unpaid",
  "INV-102|Ben|2026-12-20|Unpaid",
  "INV-103|Ana|2026-12-01|Paid",
  "INV-104|Cy|2026-12-05|Unpaid",
  "INV-105|Dee|2026-12-15|Unpaid",
  "",
  "Result:",
  "INV-104|Cy|2026-12-05|Unpaid",
  "INV-101|Ana|2026-12-10|Unpaid",
  "(102 not due, 103 paid, 105 due today; < strict.)",
  "",
  "When to use: Mondays, one paste turns a 500-row ledger into today's chase list - no filtering, sorting or copying by hand (saves ~1h weekly).",
  "",
  "Error checklist:",
  "- #N/A: nothing overdue or F1/Status mismatch. Fix: real date in F1; Unpaid (case ok, trailing space not).",
  "- Text dates skipped. Fix: Format C as Date; real dates right-align.",
  "- Row 101+ ignored. Fix: raise 100 in all ranges.",
  "- Blank Due/Status skipped. Fix: fill both.",
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lines.join("\n"), "utf8");
