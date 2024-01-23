"use client";

import { useState } from "react";
import { settingsContext } from "./SettingsContext";
import { ChildrenProps, SettingsContextProps, TimerLengthProps, TimerSize, DataProps } from "../lib/types";
import { VIDEOS_DATA as videos, TIMER_SIZES_DATA as timerSizes, SPOTIFY_PLAYLIST_DATA as playlists, DEFAULT_TIMER_DATA as defaultTimer, AMBIENT_SOUNDS_DATA as ambientSounds  } from "../lib/data";
import { getLocalStorageItem } from "../lib/settings";

export default function SettingsProvider({ children }: ChildrenProps) {
  const localTimeLength = getLocalStorageItem("timerLength") || defaultTimer;
  const localTimerSize = getLocalStorageItem("timerSize") || timerSizes[0];
  const localVideoBackground = getLocalStorageItem("videoBackground") || videos[4];
  const localSpotifyPlaylist = getLocalStorageItem("spotifyPlaylist") || playlists[0];
  const localIsSpotifyExpanded = getLocalStorageItem("isSpotifyExpanded");
  const localCurrentSound = getLocalStorageItem("currentSound") || ambientSounds[0];

  const [timerLength, setTimerLength] = useState<TimerLengthProps>(localTimeLength);
  const [timerSize, setTimerSize] = useState<TimerSize>(localTimerSize);
  const [videoBackground, setVideoBackground] = useState<DataProps>(localVideoBackground);
  const [spotifyPlaylist, setSpotifyPlaylist] = useState<DataProps>(localSpotifyPlaylist);
  const [isSpotifyExpanded, setIsSpotifyExpanded] = useState<boolean>(localIsSpotifyExpanded);
  const [isTimerLocked, setIsTimerLocked] = useState<boolean>(false);
  const [isSpotifyLocked, setIsSpotifyLocked] = useState<boolean>(false);

  const [ currentSound, setCurrentSound ] = useState(localCurrentSound)


  return (
    <settingsContext.Provider value={{
      timerLength,
      setTimerLength,
      timerSize,
      setTimerSize,
      videoBackground,
      setVideoBackground,
      isTimerLocked,
      setIsTimerLocked,
      spotifyPlaylist,
      setSpotifyPlaylist,
      isSpotifyExpanded,
      setIsSpotifyExpanded,
      isSpotifyLocked,
      setIsSpotifyLocked,
      currentSound,
      setCurrentSound
    } as SettingsContextProps}>
      {children}
    </settingsContext.Provider>
  );
}