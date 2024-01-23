import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import Draggable from "react-draggable";
import PomodoroWidget from "./PomodoroWidget";
import { Tooltip } from "@nextui-org/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faLockOpen } from "@fortawesome/free-solid-svg-icons";

/**
 * PomodoroTimer Component
*
* Displays Pomodoro Timer
*
*
*/
export default function PomodoroTimerDraggable() {
  const { timerSize, isTimerLocked } = useContext(settingsContext);

  return (
    <Draggable cancel="button" bounds="parent" disabled={isTimerLocked}>
      <div className={`group z-10 p-5 rounded-lg ${isTimerLocked ? "" : "hover:border-[rgba(255,255,255,0.1)] "} border border-transparent text-white text-shadow place-self-center cursor-move text-${timerSize.value === "small" ? "left" : "center"}`}>
        <PomodoroWidget />
        <PomodoroQuickSettings/>
      </div>
    </Draggable>
  );
}


function PomodoroQuickSettings() {
  const {isTimerLocked, setIsTimerLocked } = useContext(settingsContext);

  return (
    <div className="group-hover:opacity-80 opacity-0 text-white transition-opacity ease-in-out grid gap-1 absolute top-0 -right-7">
      <Tooltip placement="right-end" classNames={{content:"text-white bg-[rgba(255,255,255,0.5)]"}} content={isTimerLocked ? "locked" : "unlocked"}>
        <button onClick={() => setIsTimerLocked((prev: boolean) => !prev)}>
          <FontAwesomeIcon icon={isTimerLocked ? faLock : faLockOpen} />
        </button>
      </Tooltip>
    </div>
  );
}
