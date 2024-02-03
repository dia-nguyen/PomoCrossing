"use client";

import { useState, useEffect, useContext, useCallback } from "react";
import { settingsContext } from "../SettingsContext";
import Timer from "./Timer";
import useSound from "use-sound";
import TimerButton from "./TimerButton";
import TimerLabel from "./TimerLabel";
import useCountdown from "@/app/lib/hooks";
import { Spinner } from "@nextui-org/react";

/**
 * PomodoroTimer Component
*
* Displays Pomodoro Timer
*
*
**/

export default function PomodoroTimer() {
  const { timerSettings, setShowAlert, isBreaktime, setIsBreakTime } = useContext(settingsContext);
  const { timerLength, isExpanded, isAlertSoundEnabled, isAlertShowing } = timerSettings;
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [alertSound] = useSound("/tones/animal_crossing_beep.mp3");
  const isLongbreak = cyclesCompleted > 0 && cyclesCompleted % 3 === 0;
  const timeRemaining = useCountdown(timerLength, isCountingDown, isBreaktime, isLongbreak);
  const END_TIME = "00:00";

  const pauseTimer = () => {
    setIsCountingDown(false);
  };

  const resumeTimer = () => {
    setIsCountingDown(true);
  };

  const toggleBreaktime = useCallback(() => {
    setIsBreakTime((prev: boolean) => !prev);
  }, [setIsBreakTime]);

  const playAlert = useCallback(() => {
    if (isAlertSoundEnabled) alertSound();
    if (isAlertShowing) setShowAlert(true);
  }, [alertSound, setShowAlert, isAlertSoundEnabled]);

  useEffect(() => {
    document.title = `${timeRemaining} - Pomo Crossing`;
    if (timeRemaining === END_TIME) {
      playAlert();
      setIsCountingDown(false);
      if (!isBreaktime) {
        setCyclesCompleted((prev: number) => prev += 1);
      }
      toggleBreaktime();
    }
  }, [setCyclesCompleted, timeRemaining, toggleBreaktime, playAlert]);

  // ensure it stops counting down everytime the timerLengths change
  useEffect(() => {
    setIsCountingDown(false);
  }, [timerLength]);

  useEffect(() => {
    setIsLoading(false);
  }, [timeRemaining]);

  if (isLoading) return (<Spinner size="lg" />);
  return (
    <div className={`${isExpanded ? "" : "flex items-center"}`} >
      {isExpanded && (<TimerLabel isBreaktime={isBreaktime} isLongbreak={isLongbreak} />)}
      <Timer time={timeRemaining} />
      <TimerButton handleClick={isCountingDown ? pauseTimer : resumeTimer} label={`${isCountingDown ? "pause" : "start"}`} />
      <TimerButton handleClick={toggleBreaktime} label="restart" />
    </div>
  );
}
