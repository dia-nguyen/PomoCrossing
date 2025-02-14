import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import React from "react";

export interface SettingsContextProps {
  videoBackground: VideoProps;
  setVideoBackground: ({}) => void;
  spotifyPlaylist: VideoProps;
  setSpotifyPlaylist: ({}) => void;
  isTimerLocked: boolean;
  setIsTimerLocked: ({}) => void;
  isAmbientLocked: boolean;
  setIsAmbientLocked: ({}) => void;
  isSpotifyExpanded: boolean;
  setIsSpotifyExpanded: ({}) => void;
  isSpotifyLocked: boolean;
  setIsSpotifyLocked: ({}) => void;
  ambienceSettings: AmbienceSettings;
  setAmbienceSettings: ({}) => void;
  timerSettings: TimerSettings;
  setTimerSettings: ({}) => void;
  videoSettings: VideoSettings;
  setVideoSettings: ({}) => void;
  musicPlayerSettings: MusicPlayerSettings;
  setMusicPlayerSettings: ({}) => void;
  showAlert: boolean;
  setShowAlert: ({}) => void;
  isBreaktime: boolean;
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

export interface VideoProps {
  label: string;
  value: string;
  id: string;
}
export interface SoundProps {
  label: string;
  id: string;
  icon: IconDefinition;
}

export interface SpotifyPlaylistProps {
  id: string;
  name: string;
}

export type TimerSize = {
  label: string;
  value: string;
};

export interface ReadableTimeProps {
  time: string;
}

export type HandleClickType = () => void;

export interface HandleClickProps {
  handleClick: HandleClickType;
}

export type TimerSettings = {
  timerLength: TimerLengthProps;
  timerSize: TimerSize;
  isExpanded: boolean;
  isAlertSoundEnabled: boolean;
  isAlertShowing: boolean;
};

export type VideoSettings = {
  videoBackground: VideoProps;
  customVideoBackground: VideoProps;
};

export type MusicPlayerSettings = {
  spotifyPlaylist: SpotifyPlaylistProps;
  isExpanded: boolean;
  isHidden: boolean;
  customSpotifyPlaylist: string;
};

export type AmbienceSettings = {
  currentSound: SoundProps;
  isHidden: boolean;
};

export type Playlist = {
  name: string;
  description: string;
  id: string;
  images: {
    url: string;
  }[];
};
