import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { ReadableTimeProps } from "../lib/types";

export default function Timer({ time }: { time: ReadableTimeProps; }) {
  const { timerSize } = useContext(settingsContext);
  const sizeClasses = {
    "default": "9xl",
    "medium": "7xl",
    "small": "6xl mr-4",
  }
  // treat timerSize.value as a key of the sizeClasses object.
  const sizeClass = sizeClasses[timerSize.value as keyof typeof sizeClasses];

  return (
    <span className={`flex tabular-nums`}>
       <div className={`text-${sizeClass}`}> {time.min}:{time.sec}</div>
    </span>
  );
}