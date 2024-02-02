import { Switch, Tooltip } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfo, faInfoCircle } from "@fortawesome/free-solid-svg-icons";

export default function TimerDisplayAlertToggle() {
  const { timerSettings, setTimerSettings } = useContext(settingsContext);
  const { isAlertShowing } = timerSettings;

  return (
    <Switch
      aria-label="Display Alert"
      isSelected={isAlertShowing}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isAlertShowing, timerSettings, "timerSettings", "isAlertShowing", setTimerSettings)}
    >
      <label className="text-small">
        Display Alert
        <Tooltip size="sm" showArrow  content="Show or hide on-screen notifications for session transitions.">
          <FontAwesomeIcon className="text-xs ml-2 text-default-300" icon={faInfoCircle} />
        </Tooltip>
      </label>
    </Switch>
  );
}