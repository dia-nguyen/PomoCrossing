"use client";

import { useState, useEffect, useContext, useCallback } from "react";
import { settingsContext } from "../SettingsContext";
import { formatTime } from "../../lib/helpers";
import Timer from "./Timer";
import { ReadableTimeProps } from "../../lib/types";
import useSound from "use-sound";
import TimerButton from "./TimerButton";
import TimerLabel from "./TimerLabel";

/**
 * PomodoroTimer Component
*
* Displays Pomodoro Timer
*
*
*/
export default function PomodoroWidget() {
  const { timerSettings, setShowAlert, isBreaktime, setIsBreakTime } = useContext(settingsContext);
  const { isExpanded, timerLength } = timerSettings;
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [countdownTime, setCountdownTime] = useState<number>(timerLength.focus); // in ms
  const [playAlert] = useSound("/tones/animal_crossing_beep.mp3");

  const DEFAULT_TIMER = {
    min: (countdownTime < 10 ? "0" : "") + (countdownTime).toString(),
    sec: "00",
  };

  const [time, setTime] = useState<ReadableTimeProps>({
    min: DEFAULT_TIMER.min,
    sec: DEFAULT_TIMER.sec,
  });

  const isLongbreak = cyclesCompleted > 0 && cyclesCompleted % 3 === 0;

  const toggleBreaktime = useCallback(() => {
    setIsBreakTime((prev: boolean) => !prev);
  }, [setIsBreakTime]);

  useEffect(() => {
    let targetTime = new Date().getTime() + countdownTime * 60000 + 1000;

    if (isCountingDown) {
      const countDown = setInterval(() => {
        const currentTime = new Date().getTime();
        const timeRemaining = Math.max(targetTime - currentTime);

        if (timeRemaining <= 0) {
          playAlert();
          setShowAlert(true);
          clearInterval(countDown);
          if (!isBreaktime) {
            setCyclesCompleted((prev: number) => prev += 1);
          }
          toggleBreaktime();
          return;
        }

        setTime(formatTime(timeRemaining));
      }, 1000);
      return () => {
        clearInterval(countDown);
      };
    }
  }, [countdownTime, isCountingDown, isBreaktime, playAlert, setShowAlert, toggleBreaktime]);

  const pauseTimer = () => {
    setIsCountingDown(false);
  };

  const resumeTimer = () => {
    setIsCountingDown(true);
  };


  const resetTimer = useCallback(() => {
    if (isBreaktime) {
      setCountdownTime(timerLength.shortBreak);
      if (isLongbreak) {
        setCountdownTime(timerLength.longBreak);
      }
    } else {
      setCountdownTime(timerLength.focus);
    }
  }, [isBreaktime, isLongbreak, timerLength]);

  useEffect(() => {
    // Move setTime and setIsCountingDown logic here
    setTime({
      min: DEFAULT_TIMER.min,
      sec: DEFAULT_TIMER.sec
    });
    setIsCountingDown(false);
  }, [countdownTime, DEFAULT_TIMER.min, DEFAULT_TIMER.sec]);


  useEffect(() => {
    resetTimer();
  }, [isBreaktime, timerLength, resetTimer]);

  return (
    <>
      {isExpanded && (<TimerLabel isBreaktime={isBreaktime} isLongbreak={isLongbreak} />)}
      <div className={`${isExpanded ? "" : "flex items-center"}`} >
        <Timer time={time} />
        <TimerButton handleClick={isCountingDown ? pauseTimer : resumeTimer} label={`${isCountingDown ? "pause" : "start"}`} />
        <TimerButton handleClick={toggleBreaktime} label="restart" />
      </div>

      {/* <div>completed: {cyclesCompleted}</div> */}
    </>
  );
}

