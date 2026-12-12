export type Sender = "me" | "them";

export type Message = {
  from: Sender;
  text: string;
  /** Extra silence in seconds before this message starts. */
  pauseBefore?: number;
};

export type ChatScript = {
  contact: string;
  contactSubtitle?: string;
  messages: Message[];
};

export type TimedMessage = Message & {
  /** Frame where the typing dots appear (incoming only). */
  typingFrom: number;
  /** Frame where the bubble appears. */
  showAt: number;
};

// Reading speed: a short base time plus time per character.
// Tuned so a viewer can read every bubble without pausing the video.
const READ_BASE_SEC = 0.6;
const READ_PER_CHAR_SEC = 0.06;
const TYPING_BASE_SEC = 0.5;
const TYPING_PER_CHAR_SEC = 0.025;
const TYPING_MAX_SEC = 2.2;
const OUTRO_SEC = 2;

export const readSeconds = (text: string) =>
  READ_BASE_SEC + READ_PER_CHAR_SEC * text.length;

export const typingSeconds = (text: string) =>
  Math.min(TYPING_MAX_SEC, TYPING_BASE_SEC + TYPING_PER_CHAR_SEC * text.length);

export const timeScript = (
  script: ChatScript,
  fps: number,
): { messages: TimedMessage[]; durationInFrames: number } => {
  let cursor = 0.4; // seconds of empty chat before the first message
  const messages: TimedMessage[] = [];

  for (const message of script.messages) {
    cursor += message.pauseBefore ?? 0;
    const typingFrom = cursor;
    if (message.from === "them") {
      cursor += typingSeconds(message.text);
    }
    const showAt = cursor;
    messages.push({
      ...message,
      typingFrom: Math.round(typingFrom * fps),
      showAt: Math.round(showAt * fps),
    });
    cursor += readSeconds(message.text);
  }

  return {
    messages,
    durationInFrames: Math.max(1, Math.round((cursor + OUTRO_SEC) * fps)),
  };
};
