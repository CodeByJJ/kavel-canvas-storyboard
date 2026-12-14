# Kavel Canvas Storyboard & Audio-Beat Shot Planner

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

## Interactive Browser Storyboard Tool

Live GitHub Pages demo: https://codebyjj.github.io/kavel-canvas-storyboard/

`kavel-canvas-storyboard` is a zero-dependency HTML5 Canvas and ES-module shot timeline utility built for creators planning multi-shot 4K clips with synchronized sound on [Kavel](https://www.kavel.ai/).

### Features
- Rule-of-thirds and safe-frame Canvas preview for 16:9, 9:16, and 1:1 compositions.
- Deterministic 4-slot shot compiler (`subject`, `camera`, `lighting`, `audioBeat`) with cumulative timecodes.
- Ready-to-paste JSON manifests for stylized character art including [Blythe doll](https://www.kavel.ai/image/blythe-doll-ai-generator) key frames and 4K native-audio sequences on [Kavel](https://www.kavel.ai/).
- Tested with native `node --test` (zero external packages).

### Run Unit Tests
```bash
npm test
```

### Endpoints & Companion Tools
- Studio Workspace: [Kavel](https://www.kavel.ai/)
- Stylized Character Workspace: [Blythe doll](https://www.kavel.ai/image/blythe-doll-ai-generator)
- Remote MCP Endpoint: https://www.kavel.ai/api/mcp
- Machine-Readable Manifest: https://www.kavel.ai/llms.txt
- Plans & Credit Rates: https://www.kavel.ai/pricing
- Godot 4 EditorPlugin: https://github.com/CodeByJJ/godot-kavel-video-addon
- Wasmer WASI CLI: https://wasmer.io/kavelai/kavel-mcp
- Creator Hub: https://hipolink.net/kavel

License: MIT · Support: support@kavel.ai
