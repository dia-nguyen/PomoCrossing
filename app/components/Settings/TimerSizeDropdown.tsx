import { Select, SelectItem } from "@nextui-org/react";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { timerSizes } from "../../lib/data";
import { saveToLocalStorage } from "../../lib/settings";

export default function TimerSizeDropdown() {
  const { timerSettings, setTimerSettings } = useContext(settingsContext);
  const timerSettingsRef = useRef(timerSettings);
  const { timerSize } = timerSettingsRef.current;
  const [value, setValue] = useState<any>(new Set([timerSize.value]));

  useEffect(() => {
   timerSettingsRef.current = timerSettings;
  }, [timerSettings]);

  useEffect(() => {
    if (value.currentKey) {
      const selectedSize = timerSizes.find(size => size.value === value.currentKey);
      if (selectedSize) {
        saveToLocalStorage(selectedSize, timerSettingsRef.current, "timerSettings", "timerSize", setTimerSettings);
      }
    }
  }, [value, setTimerSettings]);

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
