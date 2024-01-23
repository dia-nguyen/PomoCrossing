import { Select, SelectItem } from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { TIMER_SIZES_DATA as timerSizes } from "../lib/data";
import { saveToLocalStorage } from "../lib/settings";

export default function TimerSizeDropdown() {
  const { setTimerSize, timerSize } = useContext(settingsContext);
  const [value, setValue] = useState<any>(new Set([timerSize.value]));

  useEffect(() => {
    if (value.currentKey) {
      const selectedSize = timerSizes.find(size => size.value === value.currentKey);
      if (selectedSize) {
        saveToLocalStorage(selectedSize, "timerSize", setTimerSize);
      }
    }
   }, [value, setTimerSize]);

  return (
    <Select
      label="Timer Size"
      className="w-full"
      placeholder={timerSize.label}
      selectedKeys={value}
      onSelectionChange={setValue}
    >
      {timerSizes.map((size) => (
        <SelectItem key={size.value} value={size.value}>
          {size.label}
        </SelectItem>
      ))}
    </Select>
  );
}
