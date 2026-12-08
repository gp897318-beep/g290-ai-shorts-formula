// AI Shorts formula: hook 0-1s, word-by-word captions, 2s re-hook beats, loop-back end.
// Rogi Jo formula compressed: alarm+balance hook, yellow money/time, cut every 2s.
import { writeFileSync, mkdirSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const text = "H0-1s:06:00 alarm+bal $412>438;VO'I slept,AI farmed.'Loop:win?CAP:word-by-word,Anton 90px bottom,yel $/time.BEATS 2-8s:02:00/03:30/05:00 1 line ea;8s'then it broke';20s fail;26s bal now;30s Q 4 tomorrow;END>alarm.TOOLS:CapCut+ElevenLabs .9x;cut 2s.Series:same hook/caps,new bal.";
writeFileSync(`${out}/entry.txt`, text, "utf8");
