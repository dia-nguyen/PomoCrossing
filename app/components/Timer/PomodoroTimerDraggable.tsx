import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import Draggable from "react-draggable";
import PomodoroWidget from "./PomodoroWidget";
import PomodoroQuickSettings from "./PomdoroQuickSettings";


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


