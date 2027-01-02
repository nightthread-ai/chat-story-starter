# chat-story-scene

A Claude Code skill that turns a short chat script into a vertical text-message story clip (1080x1920). It has typing dots, bubbles that pop in, big captions and a rainy night road drawn in code. Each message stays on screen for as long as it takes to read.

## Try it

- "make a creepy text story clip about a wrong number"
- "turn this chat into a vertical video: [paste your messages]"
- "make a 20-second texting story where the last message changes everything"

Claude copies the template into a folder you choose, writes `script.json` with you, and shows you how to preview and render.

## What it runs

- It copies the files in `template/` into the folder you choose.
- It runs `npm install` there. That downloads Remotion and React from npm, at the versions in the lockfile.
- The first render downloads Chrome Headless Shell, which Remotion uses to draw the frames.
- Rendering happens on your computer. The skill doesn't upload your chat or your video.

It makes no images, video or voices with AI models. Every frame is drawn by the code in the template.

## What you need

Node 18 or newer. No account.

## If something breaks

- `npm run check` finds mistakes in the code.
- `npm run still` renders one frame, which is faster than the whole clip.
- Still stuck? Open an issue: https://github.com/nightthread-ai/chat-story-starter/issues

## License

MIT. Remotion has its own license: free for individuals and for companies of up to 3 people, larger companies need a company license (https://remotion.dev/license). Not affiliated with or endorsed by Remotion.
