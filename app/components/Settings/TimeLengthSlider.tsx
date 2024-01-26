import { Slider } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { formatTimerLabel } from "../../lib/helpers";
import { saveToLocalStorage } from "../../lib/settings";

export default function TimerLengthSliders() {
  const { timerSettings, setTimerSettings } = useContext(settingsContext);
  const { timerLength } = timerSettings;

  const timerLengths = Object.entries(timerLength).map(([key, value]) => (
    <Slider
      label={formatTimerLabel(key)}
      key={key}
      step={1}
      maxValue={60}
      minValue={1}
      defaultValue={value}
      className="w-full"
      onChangeEnd={(e) => {
        const newTimerLength = {
          ...timerLength,
          [key]: e,
        };
        saveToLocalStorage(newTimerLength, timerSettings, "timerSettings", "timerLength", setTimerSettings);

      }}

    />
  ));
  return (
    <>
      {timerLengths}
    </>
  );
}