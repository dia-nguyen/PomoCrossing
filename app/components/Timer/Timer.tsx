import { useContext } from "react";
import { settingsContext } from "../SettingsContext";

export default function Timer({ time }: { time: string; }) {
  const { timerSettings } = useContext(settingsContext);
  const { timerSize } = timerSettings;

  const sizeClasses = {
    "xlarge": "10xl leading-tight",
    "large": "9xl leading-none",
    "medium": "8xl",
    "small": "7xl",
  };
  // treat timerSize.value as a key of the sizeClasses object.
  const sizeClass = sizeClasses[timerSize.value as keyof typeof sizeClasses];

  return (
    <span className={`flex tabular-nums`}>
      <div className={`tracking-wider text-${sizeClass}`}>{time}</div>
    </span>
  );
}