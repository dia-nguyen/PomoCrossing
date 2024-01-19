import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { ReadableTimeProps } from "../lib/types";

export default function Timer({ time }: { time: ReadableTimeProps; }) {
  const { timerSize } = useContext(settingsContext);

  if (timerSize.value === "default") {
    return (
      <div className="text-9xl">
        <span className="inline-block w-40">{time.min}</span> <span className="inline-block">:</span> <span className="inline-block w-40">{time.sec}</span>
      </div>
    );
  }
  if (timerSize.value === "medium") {
    return (
      <div className="text-7xl">
        <span className="inline-block w-24">{time.min}</span> <span className="inline-block">:</span> <span className="inline-block w-24">{time.sec}</span>
      </div>
    );
  }

  if (timerSize.value === "small") {
    return (
      <span className="text-6xl mr-4">
        <span className="inline-block w-18">{time.min}</span> <span className="inline-block">:</span> <span className="inline-block w-18">{time.sec}</span>
      </span>
    );

  }
}
