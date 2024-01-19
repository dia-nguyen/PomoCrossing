"use client";

import { useState, useEffect, useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { formatTime } from "../lib/helpers";
import Draggable from "react-draggable";
import Timer from "./Timer";
import { ReadableTimeProps } from "../lib/types";
import useSound from "use-sound";
import TimerButton from "./TimerButton";

/**
 * PomodoroTimer Component
*
* Displays Pomodoro Timer
*
*
*/
export default function PomodoroTimer() {
  const { timerLength, isCountingDown, setIsCountingDown, cyclesCompleted, setCyclesCompleted, timerSize, isTimerLocked } = useContext(settingsContext);
  const [isBreaktime, setIsBreakTime] = useState<boolean>(false);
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

  useEffect(() => {
    let targetTime = new Date().getTime() + countdownTime * 60000 + 1000;

    if (isCountingDown) {
      const countDown = setInterval(() => {
        const currentTime = new Date().getTime();
        const timeRemaining = Math.max(targetTime - currentTime);

        if (timeRemaining <= 0) {
          playAlert();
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
  }, [countdownTime, isCountingDown]);

  const pauseTimer = () => {
    setIsCountingDown(false);
  };

  const resumeTimer = () => {
    setIsCountingDown(true);
  };

  const toggleBreaktime = () => {
    setIsBreakTime(prev => !prev);
  };

  const resetTimer = () => {
    if (isBreaktime) {
      setCountdownTime(timerLength.shortBreak);
      if (isLongbreak) {
        setCountdownTime(timerLength.longBreak);
      }
    } else {
      setCountdownTime(timerLength.focus);
    }
  };

  useEffect(() => {
    // Move setTime and setIsCountingDown logic here
    setTime({
      min: DEFAULT_TIMER.min,
      sec: DEFAULT_TIMER.sec
    });
    setIsCountingDown(false);
  }, [countdownTime]);


  useEffect(() => {
    resetTimer();
  }, [isBreaktime, timerLength]);


  return (
    <Draggable cancel="button" bounds="parent" disabled={isTimerLocked}>
      <div className={`z-10 text-white place-self-center text-${timerSize.value === "small" ? "left" : "center"}`}>

        {timerSize.value !== "small" &&
          (<div className="mb-2">{isBreaktime ? isLongbreak ? "let's stretch" : "break time" : "lets focus!"}</div>)
        }

        <div className={`${timerSize.value === "small" ? "flex items-center" : ""}`} >
          <Timer time={time} />
          <TimerButton handleClick={isCountingDown ? pauseTimer : resumeTimer} label={`${isCountingDown ? "pause" : "start"}`} />
          <TimerButton handleClick={toggleBreaktime} label="restart" />
        </div>

        {/* <div>completed: {cyclesCompleted}</div> */}

      </div>
    </Draggable>
  );
}
