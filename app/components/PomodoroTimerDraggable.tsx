import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import Draggable from "react-draggable";
import PomodoroWidget from "./PomodoroWidget";
import { Button, Tooltip } from "@nextui-org/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faLockOpen, faArrowsUpDownLeftRight, faExpand, faCompress } from "@fortawesome/free-solid-svg-icons";
import { saveToLocalStorage } from "../lib/settings";

/**
 * PomodoroTimer Component
*
* Displays Pomodoro Timer
*
*
*/
export default function PomodoroTimerDraggable() {
  const { timerSettings, isTimerLocked } = useContext(settingsContext);
  const { timerSize } = timerSettings;
  return (
    <Draggable cancel="button" bounds="parent" disabled={isTimerLocked}>
      <div className={`group z-10 p-5 rounded-lg opacity-95 transition-opacity transition-text-shadow ease-in-out ${isTimerLocked ? "" : "hover:opacity-100 hover-text-shadow"} border border-transparent text-default-100 text-shadow place-self-center cursor-move text-${timerSize.value === "small" ? "left" : "center"}`}>
        <PomodoroWidget />
        <PomodoroQuickSettings />
      </div>
    </Draggable>
  );
}


function PomodoroQuickSettings() {
  const { isTimerLocked, setIsTimerLocked, timerSettings, setTimerSettings } = useContext(settingsContext);
  const { isExpanded } = timerSettings;
  return (
    <div className="group-hover:opacity-80 opacity-0 text-default-100 transition-opacity ease-in-out grid gap-1 absolute top-0 -right-7">
      <button className="pointer-events-none">
        <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
      </button>
      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isExpanded ? "expanded" : "collapsed"}>
        <button onClick={() => saveToLocalStorage(!isExpanded, timerSettings, "timerSettings", "isExpanded", setTimerSettings)}>
          <FontAwesomeIcon icon={isExpanded ? faExpand : faCompress} />
        </button>
      </Tooltip>
      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isTimerLocked ? "locked" : "unlocked"}>
        <button onClick={() => setIsTimerLocked((prev: boolean) => !prev)}>
          <FontAwesomeIcon icon={isTimerLocked ? faLock : faLockOpen} />
        </button>
      </Tooltip>
    </div>
  );
}
