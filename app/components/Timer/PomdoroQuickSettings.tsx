import { Tooltip } from "@nextui-org/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faLockOpen, faArrowsUpDownLeftRight, faExpand, faCompress } from "@fortawesome/free-solid-svg-icons";
import { saveToLocalStorage } from "../../lib/settings";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";

export default function PomodoroQuickSettings() {
  const { isTimerLocked, setIsTimerLocked, timerSettings, setTimerSettings } = useContext(settingsContext);
  const { isExpanded } = timerSettings;
  return (
    <div className="group-hover:opacity-80 opacity-0 text-default-100 transition-opacity ease-in-out grid gap-1 absolute top-0 -right-7">
      <div className="pointer-events-none">
        <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
      </div>
      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isExpanded ? "expanded" : "collapsed"}>
        <button onClick={() => saveToLocalStorage(!isExpanded, timerSettings, "timerSettings", "isExpanded", setTimerSettings)}  aria-label="Timer Expand">
          <FontAwesomeIcon icon={isExpanded ? faExpand : faCompress} />
        </button>
      </Tooltip>
      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isTimerLocked ? "locked" : "unlocked"}>
        <button onClick={() => setIsTimerLocked((prev: boolean) => !prev)}  aria-label="Timer Lock">
          <FontAwesomeIcon icon={isTimerLocked ? faLock : faLockOpen} />
        </button>
      </Tooltip>
    </div>
  );
}
