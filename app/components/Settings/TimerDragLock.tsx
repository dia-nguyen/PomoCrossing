import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";

export default function TimerDragLock() {
  const { isTimerLocked, setIsTimerLocked } = useContext(settingsContext);
  return (
    <Switch
      aria-label="Lock Timer"
      isSelected={isTimerLocked}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => setIsTimerLocked((prev: boolean) => !prev)}
    >
      <label className="text-small">Lock Timer</label>
    </Switch>
);
}
