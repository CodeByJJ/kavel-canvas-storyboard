import test from "node:test";
import assert from "node:assert/strict";
import { createShot, compileTimeline } from "../src/timeline.mjs";

test("createShot clamps duration and resolves aspect ratio", () => {
  const s = createShot({ id: "s1", durationSec: 45, aspect: "9:16", subject: "Porcelain Blythe doll in studio spotlight" });
  assert.equal(s.durationSec, 30);
  assert.equal(s.dimensions.width, 1080);
  assert.equal(s.dimensions.height, 1920);
});

test("compileTimeline computes cumulative timecodes and prompts", () => {
  const tl = compileTimeline([
    createShot({ id: "a", durationSec: 4, subject: "Opening macro shot", audioBeat: "soft vinyl crackle" }),
    createShot({ id: "b", durationSec: 6, subject: "Wide reveal", audioBeat: "warm synth swell" })
  ]);
  assert.equal(tl.totalDurationSec, 10);
  assert.equal(tl.shots[0].startSec, 0);
  assert.equal(tl.shots[1].startSec, 4);
  assert.equal(tl.shots[1].endSec, 10);
  assert.match(tl.shots[0].prompt, /soft vinyl crackle/);
});
