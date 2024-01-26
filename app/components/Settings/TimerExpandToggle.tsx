import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export default function TimerExpandToggle() {
  const { timerSettings, setTimerSettings } = useContext(settingsContext);
  const { isExpanded } = timerSettings;

  return (
    <Switch
      aria-label="Expand Timer"
      isSelected={isExpanded}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isExpanded, timerSettings, "timerSettings", "isExpanded", setTimerSettings)}

    >
      <label className="text-small">Expand Timer</label>
    </Switch>
  );
}