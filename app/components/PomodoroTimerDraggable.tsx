import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import Draggable from "react-draggable";
import PomodoroWidget from "./PomodoroWidget";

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
      <div className={`group z-10 p-3 rounded-lg ${isTimerLocked ? "" : "hover:border-[rgba(255,255,255,0.2)] "} border border-transparent text-white text-shadow place-self-center cursor-move text-${timerSize.value === "small" ? "left" : "center"}`}>
       <PomodoroWidget/>
      </div>
    </Draggable>
  );
}
