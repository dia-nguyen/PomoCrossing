"use client";

import { useState } from "react";
import { settingsContext } from "./SettingsContext"
import { ChildrenProps, SettingsContextProps, TimerLengthProps, TimerSize, DataProps } from "../lib/types";
import { VIDEOS_DATA as videos, TIMER_SIZES_DATA as timerSizes, SPOTIFY_PLAYLIST_DATA as playlists } from "../lib/data";

export default function SettingsProvider({children}:ChildrenProps){
  const [timerLength, setTimerLength] = useState<TimerLengthProps>({
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  });

  const [timerSize, setTimerSize] = useState<TimerSize>(timerSizes[0]);
  const [isDisplaySettings, setIsDisplaySettings] = useState<boolean>(false);
  const [videoBackground, setVideoBackground] = useState<DataProps>(videos[4]);
  const [spotifyPlaylist, setSpotifyPlaylist] = useState<DataProps>(playlists[0]);
  const [isTimerLocked, setIsTimerLocked] = useState<boolean>(false);
  const [isSpotifyExpanded, setIsSpotifyExpanded] = useState<boolean>(true);
  const [isSpotifyLocked, setIsSpotifyLocked] = useState<boolean>(false);


  return(
    <settingsContext.Provider value={{
      timerLength,
      setTimerLength,
      timerSize,
      setTimerSize,
      isDisplaySettings,
      setIsDisplaySettings,
      videoBackground,
      setVideoBackground,
      isTimerLocked,
      setIsTimerLocked,
      spotifyPlaylist,
      setSpotifyPlaylist,
      isSpotifyExpanded,
      setIsSpotifyExpanded,
      isSpotifyLocked,
      setIsSpotifyLocked
    } as SettingsContextProps}>
      {children}
    </settingsContext.Provider>
  )
}
