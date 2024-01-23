import { Slider } from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { TimerLengthProps } from "../lib/types";
import { formatTimerLabel } from "../lib/helpers";
import { useDebounce } from "use-debounce";
import { saveToLocalStorage } from "../lib/settings";

export default function TimerLengthSliders() {
  const { timerLength, setTimerLength } = useContext(settingsContext);
  const [tempLength, setTempLength] = useState<TimerLengthProps>(timerLength);
  const debounceDelay = 500;
  const [debouncedTimerLength] = useDebounce(tempLength, debounceDelay);

  useEffect(() => {
    if (debouncedTimerLength) {
      saveToLocalStorage(debouncedTimerLength, "timerLength", setTimerLength);
    }
  }, [debouncedTimerLength, setTimerLength]);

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
        const newTimerLength = {
          ...timerLength,
          [key]: e,
        };
        setTempLength(newTimerLength);
      }}
    />
  ));
  return (
    <>
      {timerLengths}
    </>
  );
}