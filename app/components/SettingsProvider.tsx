"use client";

import { useState } from "react";
import { settingsContext } from "./SettingsContext"
import { ChildrenProps, SettingsContextProps, TimerLengthProps, TimerSize, VideoDataProps } from "../lib/types";
import { VIDEOS_DATA as videos, TIMER_SIZES_DATA as timerSizes } from "../lib/data";

export default function SettingsProvider({children}:ChildrenProps){
  const [timerLength, setTimerLength] = useState<TimerLengthProps>({
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  });

  const [timerSize, setTimerSize] = useState<TimerSize>(timerSizes[0]);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [isDisplaySettings, setIsDisplaySettings] = useState<boolean>(false);
  const [videoBackground, setVideoBackground] = useState<VideoDataProps>(videos[4]);
  const [isTimerLocked, setIsTimerLocked] = useState<boolean>(false);

  return(
    <settingsContext.Provider value={{
      timerLength,
      setTimerLength,
      cyclesCompleted,
      setCyclesCompleted,
      isCountingDown,
      setIsCountingDown,
      timerSize,
      setTimerSize,
      isDisplaySettings,
      setIsDisplaySettings,
      videoBackground,
      setVideoBackground,
      isTimerLocked,
      setIsTimerLocked,
    } as SettingsContextProps}>
      {children}
    </settingsContext.Provider>
  )
}
