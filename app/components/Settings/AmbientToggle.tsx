import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export default function AmbientToggle() {
  const { ambienceSettings, setAmbienceSettings} = useContext(settingsContext);
  const { isHidden } = ambienceSettings;

  return (
    <Switch
      aria-label="Display Ambient Widget"
      isSelected={!isHidden}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isHidden, ambienceSettings, "ambienceSettings", "isHidden", setAmbienceSettings)}

    >
      <label className="text-small">Display Ambient Widget</label>
    </Switch>
  );
}