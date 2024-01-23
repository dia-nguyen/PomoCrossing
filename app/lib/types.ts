import React from "react";

export interface SettingsContextProps {
  timerLength: TimerLengthProps;
  setTimerLength: ({ }) => void;
  timerSize: TimerSize;
  setTimerSize: ({ }) => void;
  videoBackground: DataProps;
  setVideoBackground: ({ }) => void;
  spotifyPlaylist: DataProps;
  setSpotifyPlaylist: ({ }) => void;
  isTimerLocked: boolean;
  setIsTimerLocked: ({ }) => void;
  isSpotifyExpanded: boolean;
  setIsSpotifyExpanded: ({ }) => void;
  isSpotifyLocked: boolean,
  setIsSpotifyLocked: ({ }) => void;
  currentSound: SoundProps,
  setCurrentSound: ({ }) => void;
}

export interface TimerLengthProps {
  focus: number;
  shortBreak: number;
  longBreak: number;
}

export interface ChildrenProps {
  children: React.ReactNode;
}


export interface DataProps {
  label: string;
  value: string;
  id: string;
}

export type TimerSize = {
  label: string,
  value: string,
}

export interface ReadableTimeProps {
  min: string;
  sec: string;
}

export interface SoundProps {
  label: string,
  id: string
}

export type HandleClickType = () => void;

export interface HandleClickProps {
  handleClick: HandleClickType;
}