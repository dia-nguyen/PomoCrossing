import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { ReadableTimeProps } from "../../lib/types";

export default function Timer({ time }: { time: string; }) {
  const { timerSettings } = useContext(settingsContext);
  const { timerSize } = timerSettings;

  const sizeClasses = {
    "xlarge": "10xl leading-tight",
    "large": "9xl leading-none",
    "default": "8xl",
    "medium": "7xl",
    "small": "6xl",
  };
  // treat timerSize.value as a key of the sizeClasses object.
  const sizeClass = sizeClasses[timerSize.value as keyof typeof sizeClasses];

  return (
    <span className={`flex tabular-nums`}>
      <div className={`text-${sizeClass}`}>{time}</div>
    </span>
  );
}