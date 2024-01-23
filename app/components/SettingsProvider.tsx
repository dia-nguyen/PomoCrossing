"use client";

import { useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { ChildrenProps, SettingsContextProps, TimerLengthProps, TimerSize, DataProps } from "../lib/types";
import { VIDEOS_DATA as videos, TIMER_SIZES_DATA as timerSizes, SPOTIFY_PLAYLIST_DATA as playlists, DEFAULT_TIMER_DATA as defaultTimer, AMBIENT_SOUNDS_DATA as ambientSounds } from "../lib/data";
import { getLocalStorageItem } from "../lib/settings";

export default function SettingsProvider({ children }: ChildrenProps) {
  const [timerLength, setTimerLength] = useState<TimerLengthProps>(defaultTimer);
  const [timerSize, setTimerSize] = useState<TimerSize>(timerSizes[0]);
  const [isTimerLocked, setIsTimerLocked] = useState<boolean>(false);
  const [videoBackground, setVideoBackground] = useState<DataProps>(videos[4]);
  const [spotifyPlaylist, setSpotifyPlaylist] = useState<DataProps>(playlists[0]);
  const [isSpotifyExpanded, setIsSpotifyExpanded] = useState<boolean>(true);
  const [isSpotifyLocked, setIsSpotifyLocked] = useState<boolean>(false);
  const [currentSound, setCurrentSound] = useState(ambientSounds[0]);


  useEffect(() => {
    const localTimeLength = getLocalStorageItem("timerLength") || defaultTimer;
    const localTimerSize = getLocalStorageItem("timerSize") || timerSizes[0];
    const localVideoBackground = getLocalStorageItem("videoBackground") || videos[4];
    const localSpotifyPlaylist = getLocalStorageItem("spotifyPlaylist") || playlists[0];
    const localIsSpotifyExpanded = getLocalStorageItem("isSpotifyExpanded");
    const localCurrentSound = getLocalStorageItem("currentSound") || ambientSounds[0];

    setTimerLength(localTimeLength);
    setTimerSize(localTimerSize);
    setVideoBackground(localVideoBackground);
    setSpotifyPlaylist(localSpotifyPlaylist);
    setIsSpotifyExpanded(localIsSpotifyExpanded);
    setCurrentSound(localCurrentSound);
  }, [setTimerLength, setTimerSize, setVideoBackground, setSpotifyPlaylist, setIsSpotifyExpanded, setCurrentSound]);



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