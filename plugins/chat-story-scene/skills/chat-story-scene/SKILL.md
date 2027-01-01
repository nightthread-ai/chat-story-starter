---
name: chat-story-scene
description: Make a vertical text-message story clip (1080x1920) from a short chat script, with typing dots, bubbles that pop in, and timing set by reading speed. Use when the user wants a texting story, a chat story video, a scary text conversation, or a fake-messenger scene for Shorts, Reels or TikTok.
---

# Chat story scene

This skill sets up a small video project that turns a chat script into a vertical clip. The project is in `template/` next to this file.

## 1. Set up the project

1. Ask where to create it (default: `./chat-story` in the current folder).
2. Copy everything from this skill's `template/` folder into that location.
3. Run `npm install` there. It needs Node 18 or newer.

## 2. Write the script with the user

The story lives in `src/script.json`:

```json
{
  "contact": "Unknown",
  "contactSubtitle": "+1 (412) 555-0148",
  "hook": ["a wrong number", "knows my phone."],
  "background": "road",
  "messages": [
    { "from": "them", "text": "you changed your lock screen" },
    { "from": "me", "text": "how do you know that", "counter": "floor 1" },
    { "from": "them", "text": "your phone is facing the window", "caption": ["it was", "facing the window."] },
    { "from": "them", "text": "i know", "pauseBefore": 1.5, "counter": "floor 9" }
  ]
}
```

- `from` is `"me"` (blue, right side) or `"them"` (grey, left side, shows typing dots first).
- `pauseBefore` adds seconds of silence before a message. Use it once or twice per clip, right before the line that should land hardest.
- `hook` is big text over the first seconds. The last line is red. With a hook, the first message is on screen from the first frame.
- `background` is `"road"` (rainy night road, drawn in code) or `"plain"`.
- `caption` shows one or two big lines while a message is on screen. Use it on one or two messages, not on every one.
- `counter` is a small label that changes during the story: a floor, minutes, people in the chat. It gives viewers something to follow.
- `hook`, `background`, `caption` and `counter` are optional. Scripts made for version 1 still work.
- Timing is automatic: each bubble stays on screen for 0.6 s plus 0.06 s per character, so viewers can read it without pausing.

Rules that make a chat story work:
- The first message is the hook. It should raise a question on its own ("you changed your lock screen"), and a stranger should get it with the sound off.
- People text in lowercase, without full stops, one thought per bubble. Split long lines.
- One reveal per clip, at the end. Stop right after it. Don't explain it.
- 6 to 12 messages is enough for a 15 to 30 second clip.
- For phone numbers, use the 555-0100 to 555-0199 range. Those are reserved for fiction.
- Never use real people's names or numbers.

## 3. Preview and render

- `npm run dev` opens the preview in the browser. Edit `script.json` and the preview updates.
- `npm run still` saves one frame to `out/preview.png` for a quick look.
- `npm run render` saves the clip to `out/chat-scene.mp4`.
- `npm run check` checks the code for type errors.

Colours, font size and layout are at the top of `src/ChatScene.tsx`. The night road, big text and counter are in `src/Extras.tsx`. Timing constants are at the top of `src/timing.ts`.

## 4. Before posting

- Add a "made with AI" label if the platform asks for one and AI wrote or voiced any part.
- This clip is one scene. A full episode needs more than one scene, plus voices, sound and pacing checks.

## About

This is a free sample from Chat Story Kit by Night Thread (x.com/nightthread_ai). The paid kit makes whole stories of 15 to 45 seconds, with more scenes, voices and agent instructions: nightthread.gumroad.com/l/chat-story-kit

Built with Remotion. Not affiliated with or endorsed by Remotion. Remotion is free for individuals and companies of up to 3 people. Larger companies need a Remotion company license (remotion.pro).
