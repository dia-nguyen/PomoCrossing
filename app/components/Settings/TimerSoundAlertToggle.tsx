import { Switch, Tooltip } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfo, faInfoCircle } from "@fortawesome/free-solid-svg-icons";

export default function TimerSoundAlertToggle() {
  const { timerSettings, setTimerSettings } = useContext(settingsContext);
  const { isAlertSoundEnabled } = timerSettings;

  return (
    <Switch
      aria-label="Sound Alert"
      isSelected={isAlertSoundEnabled}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isAlertSoundEnabled, timerSettings, "timerSettings", "isAlertSoundEnabled", setTimerSettings)}

    >
      <label className="text-small">
        Sound Alert
        <Tooltip size="sm" showArrow  content="Enable or disable audio notifications for each Pomodoro session and break.">
          <FontAwesomeIcon className="text-xs ml-2 text-default-300" icon={faInfoCircle} />
        </Tooltip>
      </label>
    </Switch>
  );
}