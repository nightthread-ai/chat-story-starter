import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { TimedMessage } from "./timing";

const W = 1080;
const H = 1920;
const ACCENT = "#ff4b5c";
const FONT =
  '-apple-system, "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const DROPS = 70;
const LIGHTS = 30;
const LIGHT_COLORS = ["255,176,84", "255,206,140", "255,90,80", "170,200,255"];

/** A night road seen through a wet window. Drawn in code: change the numbers above. */
export const NightRoad: React.FC = () => {
  const f = useCurrentFrame();
  const vx = 560;
  const vy = 1000;
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(180deg,#0b1024 0,#1a1a3c 45%,#2b1b36 54%,#0a0b14 70%)" }}
    >
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs>
          {LIGHT_COLORS.map((c, i) => (
            <radialGradient key={c} id={`light${i}`}>
              <stop offset="0" stopColor={`rgba(${c},.95)`} />
              <stop offset=".45" stopColor={`rgba(${c},.45)`} />
              <stop offset="1" stopColor={`rgba(${c},0)`} />
            </radialGradient>
          ))}
        </defs>
        <polygon points={`${vx - 10},${vy} ${vx + 10},${vy} ${W + 500},${H} -500,${H}`} fill="#0d0f1a" />
        {Array.from({ length: 7 }, (_, i) => {
          const p = (i / 7 + f * 0.012) % 1;
          const depth = p ** 2.6;
          return (
            <rect
              key={i}
              x={vx - 3 - 26 * depth}
              y={vy + 920 * depth}
              width={6 + 52 * depth}
              height={4 + 190 * depth}
              fill={`rgba(235,235,255,${0.35 * p})`}
            />
          );
        })}
        {Array.from({ length: LIGHTS }, (_, i) => {
          const p = (random(`p${i}`) + f * 0.0085) % 1;
          const depth = p ** 2.3;
          const side = i % 2 ? 1 : -1;
          return (
            <circle
              key={i}
              cx={vx + side * (30 + 1000 * depth * (0.45 + random(`a${i}`) * 0.9))}
              cy={vy - (30 + 1150 * depth * (0.12 + random(`u${i}`) * 0.95))}
              r={10 + 130 * depth}
              fill={`url(#light${i % LIGHT_COLORS.length})`}
              opacity={Math.min(1, p * 4)}
            />
          );
        })}
        {Array.from({ length: DROPS }, (_, i) => {
          const runs = random(`r${i}`) < 0.28;
          const size = 3 + 7 * random(`s${i}`);
          const y0 = random(`y${i}`) * H;
          const y = runs ? ((y0 + f * (5 + 9 * random(`v${i}`))) % (H + 200)) - 100 : y0;
          const x = random(`x${i}`) * W + (runs ? 7 * Math.sin(y / 60 + i) : 0);
          return <ellipse key={i} cx={x} cy={y} rx={size} ry={size * 1.35} fill="rgba(200,218,250,.24)" />;
        })}
      </svg>
      <AbsoluteFill style={{ background: "rgba(8,10,18,.4)" }} />
    </AbsoluteFill>
  );
};

/** Two big lines on top: white, then red. Readable with the sound off. */
export const BigText: React.FC<{ lines: string[]; from: number }> = ({ lines, from }) => {
  const f = useCurrentFrame();
  const scale = interpolate(f - from, [0, 3, 7], [0.86, 1.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 400,
        left: 40,
        width: 900,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 92,
        lineHeight: 1.14,
        letterSpacing: -1.5,
        transform: `scale(${scale})`,
      }}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            color: i === lines.length - 1 && lines.length > 1 ? ACCENT : "#fff",
            WebkitTextStroke: "16px #05060b",
            paintOrder: "stroke fill",
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
};

/** Shows the hook first, then each message's caption while that message is on screen. */
export const Captions: React.FC<{ hook?: string[]; messages: TimedMessage[] }> = ({ hook, messages }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const current = [...messages].filter((m) => f >= m.showAt).pop();
  if (current?.caption) return <BigText lines={current.caption} from={current.showAt} />;
  const second = messages[1]?.showAt ?? fps * 3;
  return hook && f < Math.max(second, fps * 2) ? <BigText lines={hook} from={0} /> : null;
};

/** A small label that changes during the story: floors, minutes, people in the chat. */
export const Counter: React.FC<{ messages: TimedMessage[] }> = ({ messages }) => {
  const f = useCurrentFrame();
  const current = [...messages].filter((m) => m.counter && f >= m.showAt).pop();
  if (!current) return null;
  const scale = interpolate(f - current.showAt, [0, 3, 9], [1, 1.14, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 292,
        left: 48,
        padding: "14px 28px",
        borderRadius: 40,
        background: "#4a0f1a",
        border: `3px solid ${ACCENT}`,
        color: "#fff",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 40,
        transform: `scale(${scale})`,
        transformOrigin: "0 50%",
      }}
    >
      {current.counter}
    </div>
  );
};
