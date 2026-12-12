import React from "react";
import { Composition } from "remotion";
import { ChatScene } from "./ChatScene";
import { ChatScript, timeScript } from "./timing";
import script from "./script.json";

const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ChatScene"
    component={ChatScene}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={timeScript(script as ChatScript, FPS).durationInFrames}
    defaultProps={{ script: script as ChatScript }}
    calculateMetadata={({ props }) => ({
      durationInFrames: timeScript(props.script, FPS).durationInFrames,
    })}
  />
);
