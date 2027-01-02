# chat-story-scene

A free Claude Code skill that turns a short chat script into a vertical text-message story clip (1080x1920): typing dots, bubbles that pop in, big captions, a rainy night road drawn in code, and timing set by how long it takes to read each line.

![demo](demo.gif)

Made a video already and it looks cheap? [Answer 10 questions](https://nightthread-ai.github.io/chat-story-starter/) to find out why. It's free and runs in your browser.

## Install

In Claude Code:

```
/plugin marketplace add nightthread-ai/chat-story-starter
/plugin install chat-story-scene@night-thread
```

Or with the [skills](https://skills.sh) CLI, for Claude Code and other agents:

```
npx skills add nightthread-ai/chat-story-starter
```

You need Node 18 or newer. No account, no signup.

There's a second skill in here, [Text Story Doctor](plugins/text-story-doctor). It makes no video. It reads a chat script, times every message and shows you where it gets boring:

```
/plugin install text-story-doctor@night-thread
```

## Try it

Ask Claude one of these:

- "make a creepy text story clip about a wrong number"
- "turn this chat into a vertical video: [paste your messages]"
- "make a 20-second texting story where the last message changes everything"

Claude copies the template, writes `script.json` with you, and shows you how to preview and render.

## What it runs

The skill copies a small project into a folder you choose and runs `npm install` there (Remotion and React from npm). Rendering happens on your computer. The skill sends nothing anywhere else.

## What you get

- A small video project (`plugins/chat-story-scene/skills/chat-story-scene/template/`) with one scene: header, incoming and outgoing bubbles, typing dots, a "Read" mark.
- Optional extras, all set in `script.json`: a big hook over the first seconds, captions on key messages, a counter that changes during the story, a night road background.
- Timing from reading speed: 0.6 s plus 0.06 s per character for each bubble, typing time based on message length, and optional pauses before the key line.
- Script rules for chat stories: the hook, lowercase texting, one reveal at the end.

Edit `src/script.json` for the story, the top of `src/ChatScene.tsx` for colours and sizes, and `src/timing.ts` for pacing.

## Where it comes from

I make Night Thread, a 20-minute mystery series told in text messages, with Claude Code agents doing most of the production. This scene is the simplest piece of that setup. The shorts on our TikTok use more scenes (a mirror, a gas station, a map), voices and sound. Those are not in this free version.

The paid version is [Chat Story Kit](https://nightthread.gumroad.com/l/chat-story-kit), $29 while it's in beta. It makes whole vertical stories of 15 to 45 seconds: more scenes, group chats, a script check, covers, and voices through your own ElevenLabs account. It doesn't make 20-minute episodes yet. Updates: [x.com/nightthread_ai](https://x.com/nightthread_ai)

## License

MIT for the code and text here. The template installs Remotion from npm, which has its own license: free for individuals and companies of up to 3 people, larger companies need a company license ([remotion.dev/license](https://remotion.dev/license)).

Built with Remotion. Not affiliated with or endorsed by Remotion.
