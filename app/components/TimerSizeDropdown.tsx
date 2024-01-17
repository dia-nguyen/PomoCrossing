import { Select, SelectItem } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { TimerSize } from "../lib/types";
import { capitalize } from "../lib/helpers";

export default function TimerSizeDropdown() {
  const timerSizes: TimerSize[] = ["default", "medium", "small"];
  const { setTimerSize, timerSize } = useContext(settingsContext);
  return (
    <Select
      label="Timer Size"
      className="w-full"
      placeholder={capitalize(timerSize)}
    >
      {timerSizes.map((size) => (
        <SelectItem key={size} value={size} onClick={() => setTimerSize(size)}>
          {capitalize(size)}
        </SelectItem>
      ))}
    </Select>
  );
}
