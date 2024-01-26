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
  const { timerLength, isExpanded } = timerSettings;
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [alertSound] = useSound("/tones/animal_crossing_beep.mp3", { loop: true });

  const isLongbreak = cyclesCompleted > 0 && cyclesCompleted % 3 === 0;
  const timeRemaining = useCountdown(timerLength, isCountingDown, isBreaktime, isLongbreak);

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
    alertSound();
    setShowAlert(true);
  }, [alertSound, setShowAlert]);

  useEffect(() => {
    if (timeRemaining === "00 : 00") {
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
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  });

  if (isLoading) return <Spinner />;
  return (
    <div className={`${isExpanded ? "" : "flex items-center"}`} >
      {isExpanded && (<TimerLabel isBreaktime={isBreaktime} isLongbreak={isLongbreak} />)}
      <Timer time={timeRemaining} />
      <TimerButton handleClick={isCountingDown ? pauseTimer : resumeTimer} label={`${isCountingDown ? "pause" : "start"}`} />
      <TimerButton handleClick={toggleBreaktime} label="restart" />
    </div>
  );
}

