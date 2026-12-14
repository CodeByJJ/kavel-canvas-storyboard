export const ASPECT_RATIOS = {
  "16:9": { width: 1920, height: 1080, label: "Widescreen 4K/16:9" },
  "9:16": { width: 1080, height: 1920, label: "Vertical 9:16" },
  "1:1":  { width: 1080, height: 1080, label: "Square 1:1" }
};

export function createShot({ id, durationSec = 5, subject = "", camera = "slow dolly push-in", lighting = "golden hour rim light", audioBeat = "ambient room tone", aspect = "16:9" } = {}) {
  const ratio = ASPECT_RATIOS[aspect] || ASPECT_RATIOS["16:9"];
  return {
    id: id || "shot-1",
    durationSec: Math.max(1, Math.min(30, Number(durationSec) || 5)),
    aspect,
    dimensions: { width: ratio.width, height: ratio.height },
    subject: String(subject).trim(),
    camera: String(camera).trim(),
    lighting: String(lighting).trim(),
    audioBeat: String(audioBeat).trim()
  };
}

export function compileTimeline(shots) {
  let cursor = 0;
  const compiled = shots.map((s, idx) => {
    const startSec = cursor;
    cursor += s.durationSec;
    return {
      index: idx + 1,
      ...s,
      startSec,
      endSec: cursor,
      prompt: [s.subject, "Camera: " + s.camera, "Lighting: " + s.lighting, "Audio: " + s.audioBeat].filter(Boolean).join(". ")
    };
  });
  return { totalDurationSec: cursor, shotCount: compiled.length, workspace: "https://www.kavel.ai/", mcpEndpoint: "https://www.kavel.ai/api/mcp", shots: compiled };
}
