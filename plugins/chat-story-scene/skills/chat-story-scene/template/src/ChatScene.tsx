import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions, Counter, NightRoad } from "./Extras";
import { ChatScript, TimedMessage, timeScript } from "./timing";

const COLORS = {
  background: "#0b0b0f",
  header: "#16161c",
  them: "#26262e",
  me: "#3a6df0",
  text: "#f2f2f5",
  muted: "#8a8a96",
};

const FONT =
  '-apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const BUBBLE_FONT_SIZE = 56;

export const ChatScene: React.FC<{ script: ChatScript }> = ({ script }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const { messages } = timeScript(script, fps);

  // Only messages that have started (typing or shown) take up space.
  const visible = messages.filter((m) => frame >= m.typingFrom);
  const lastMine = [...messages]
    .filter((m) => m.from === "me" && frame >= m.showAt)
    .pop();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background, fontFamily: FONT }}>
      {script.background === "road" ? <NightRoad /> : null}
      <Header script={script} />
      <AbsoluteFill
        style={{
          // Leave a strip for the counter when the script uses one.
          top: script.messages.some((m) => m.counter) ? 390 : 260,
          // AbsoluteFill is height 100% by default: without this the list
          // would hang below the frame and the last bubble gets cut.
          height: "auto",
          bottom: 0,
          // Room at the bottom: TikTok and Reels put their own caption there.
          padding: "0 48px 400px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}
      >
        {visible.map((m, i) => (
          <Row key={i} message={m} isLastMine={m === lastMine} />
        ))}
      </AbsoluteFill>
      <Counter messages={messages} />
      <Captions hook={script.hook} messages={messages} />
    </AbsoluteFill>
  );
};

const Header: React.FC<{ script: ChatScript }> = ({ script }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 260,
      backgroundColor: COLORS.header,
      display: "flex",
      alignItems: "center",
      gap: 32,
      padding: "80px 48px 0",
      boxSizing: "border-box",
    }}
  >
    <div
      style={{
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: "#4a4a56",
        color: COLORS.text,
        fontSize: 52,
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {script.contact.slice(0, 1).toUpperCase()}
    </div>
    <div>
      <div style={{ color: COLORS.text, fontSize: 50, fontWeight: 600 }}>
        {script.contact}
      </div>
      {script.contactSubtitle ? (
        <div style={{ color: COLORS.muted, fontSize: 34, marginTop: 6 }}>
          {script.contactSubtitle}
        </div>
      ) : null}
    </div>
  </div>
);

const Row: React.FC<{ message: TimedMessage; isLastMine: boolean }> = ({
  message,
  isLastMine,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mine = message.from === "me";
  const typing = !mine && frame < message.showAt;
  const start = typing ? message.typingFrom : message.showAt;

  // Row grows from 0 so older bubbles slide up smoothly instead of jumping.
  const grow = spring({ frame: frame - start, fps, config: { damping: 200 } });
  const pop = spring({ frame: frame - message.showAt, fps, config: { damping: 14, mass: 0.6 } });

  return (
    <div
      style={{
        maxHeight: interpolate(grow, [0, 1], [0, 600]),
        opacity: interpolate(grow, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        display: "flex",
        flexDirection: "column",
        alignItems: mine ? "flex-end" : "flex-start",
        marginTop: 18,
        flexShrink: 0,
      }}
    >
      {typing ? (
        <TypingDots since={frame - message.typingFrom} />
      ) : (
        <div
          style={{
            maxWidth: "78%",
            padding: "26px 36px",
            borderRadius: 44,
            borderBottomRightRadius: mine ? 12 : 44,
            borderBottomLeftRadius: mine ? 44 : 12,
            backgroundColor: mine ? COLORS.me : COLORS.them,
            color: COLORS.text,
            fontSize: BUBBLE_FONT_SIZE,
            lineHeight: 1.3,
            scale: interpolate(pop, [0, 1], [0.85, 1]),
            transformOrigin: mine ? "bottom right" : "bottom left",
          }}
        >
          {message.text}
        </div>
      )}
      {isLastMine ? (
        <div style={{ color: COLORS.muted, fontSize: 30, marginTop: 8 }}>Read</div>
      ) : null}
    </div>
  );
};

const TypingDots: React.FC<{ since: number }> = ({ since }) => (
  <div
    style={{
      display: "flex",
      gap: 14,
      padding: "34px 40px",
      borderRadius: 44,
      borderBottomLeftRadius: 12,
      backgroundColor: COLORS.them,
    }}
  >
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: COLORS.muted,
          opacity: interpolate(
            Math.sin((since - i * 5) / 4),
            [-1, 1],
            [0.3, 1],
            { easing: Easing.inOut(Easing.quad) },
          ),
        }}
      />
    ))}
  </div>
);
