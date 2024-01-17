"use client";

import { useState } from "react";
import { settingsContext } from "./SettingsContext"
import { ChildrenProps, SettingsContextProps, TimerLengthProps, TimerSize, VideoBackground } from "../lib/types";

export default function SettingsProvider({children}:ChildrenProps){
  const [timerLength, setTimerLength] = useState<TimerLengthProps>({
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  });

  const [timerSize, setTimerSize] = useState<TimerSize>("default");
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [isDisplaySettings, setIsDisplaySettings] = useState<boolean>(false);
  const [videoBackground, setVideoBackground] = useState<VideoBackground>("library");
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