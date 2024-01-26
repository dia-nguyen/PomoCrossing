import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import React from "react";

export interface SettingsContextProps {
  videoBackground: DataProps;
  setVideoBackground: ({ }) => void;
  spotifyPlaylist: DataProps;
  setSpotifyPlaylist: ({ }) => void;
  isTimerLocked: boolean;
  setIsTimerLocked: ({ }) => void;
  isAmbientLocked: boolean,
  setIsAmbientLocked: ({ }) => void,
  isSpotifyExpanded: boolean;
  setIsSpotifyExpanded: ({ }) => void;
  isSpotifyLocked: boolean;
  setIsSpotifyLocked: ({ }) => void;
  ambienceSettings: AmbienceSettings;
  setAmbienceSettings: ({ }) => void;
  timerSettings: TimerSettings;
  setTimerSettings: ({ }) => void;
  videoSettings: VideoSettings;
  setVideoSettings: ({ }) => void;
  musicPlayerSettings: MusicPlayerSettings;
  setMusicPlayerSettings: ({ }) => void;
  showAlert: boolean;
  setShowAlert:({}) => void;
  isBreaktime: boolean,
  setIsBreakTime: ({}) => void;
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
export interface SoundProps {
  label: string;
  id: string;
  icon: IconDefinition;
}

export type TimerSize = {
  label: string;
  value: string;
};

export interface ReadableTimeProps {
  min: string;
  sec: string;
}

export type HandleClickType = () => void;

export interface HandleClickProps {
  handleClick: HandleClickType;
}

export type TimerSettings = {
  timerLength: TimerLengthProps;
  timerSize: TimerSize;
  isExpanded: boolean;
};

export type VideoSettings = {
  videoBackground: DataProps;
};

export type MusicPlayerSettings = {
  spotifyPlaylist: DataProps;
  isExpanded: boolean;
  isHidden: boolean;
};

export type AmbienceSettings = {
  currentSound: SoundProps;
  isHidden: boolean;
};