import React from "react";

export interface SettingsContextProps {
  timerLength: TimerLengthProps;
  setTimerLength: ({}) => void;
  cyclesCompleted: number;
  setCyclesCompleted: ({}) => void;
  isCountingDown: boolean;
  setIsCountingDown: ({}) => void;
  timerSize: TimerSize;
  setTimerSize: ({}) => void;
  isDisplaySettings: boolean;
  setIsDisplaySettings: ({}) => void;
  videoBackground: VideoBackground;
  setVideoBackground: ({}) => void;
  isTimerLocked: boolean;
  setIsTimerLocked: ({}) => void;
}

export interface TimerLengthProps {
  focus: number;
  shortBreak: number;
  longBreak: number;
}

export interface ChildrenProps {
  children: React.ReactNode;
}

export type TimerSize = "default" | "medium" | "small";

export type VideoBackground = "library" | "cafe" | "winter";

export interface ReadableTimeProps {
  min: string;
  sec: string;
}

export type HandleClickType = () => void;

export interface HandleClickProps {
  handleClick: HandleClickType
}