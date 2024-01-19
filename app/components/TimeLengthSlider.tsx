import { Slider } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { TimerLengthProps } from "../lib/types";
import { formatTimerLabel } from "../lib/helpers";

export default function TimerLengthSliders() {
  const { timerLength, setTimerLength } = useContext(settingsContext);

  const timerLengths = Object.entries(timerLength).map(([key, value]) => (
    <Slider
      label={formatTimerLabel(key)}
      key={key}
      step={1}
      maxValue={60}
      minValue={1}
      defaultValue={value}
      className="w-full"
      onChange={(e) => {
        setTimerLength((prev: TimerLengthProps) => ({
          ...prev,
          [key]: e
        }));
      }}
    />
  ));
  return (
    <>
      {timerLengths}
    </>
  );
}