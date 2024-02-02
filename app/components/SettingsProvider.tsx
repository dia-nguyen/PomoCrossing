"use client";

import { useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { ChildrenProps, SettingsContextProps, TimerSettings, VideoSettings, MusicPlayerSettings, AmbienceSettings } from "../lib/types";
import { getLocalStorageItem } from "../lib/settings";
import { getDefaultSettings } from "../lib/data";

export default function SettingsProvider({ children }: ChildrenProps) {
  const [timerSettings, setTimerSettings] = useState<TimerSettings>(getDefaultSettings().timer);
  const [videoSettings, setVideoSettings] = useState<VideoSettings>(getDefaultSettings().video);
  const [musicPlayerSettings, setMusicPlayerSettings] = useState<MusicPlayerSettings>(getDefaultSettings().musicPlayer);
  const [ambienceSettings, setAmbienceSettings] = useState<AmbienceSettings>(getDefaultSettings().ambience);
  // separate states that are not saved to local storage
  const [isTimerLocked, setIsTimerLocked] = useState<boolean>(false);
  const [isSpotifyLocked, setIsSpotifyLocked] = useState<boolean>(false);
  const [isAmbientLocked, setIsAmbientLocked] = useState<boolean>(false);
  const [isBreaktime, setIsBreakTime] = useState<boolean>(false);
  const [showAlert, setShowAlert] = useState<boolean>(false);

  useEffect(() => {
    const storageAmbienceSettings = getLocalStorageItem("ambienceSettings") || getDefaultSettings().ambience;
    const storageTimerSettings = getLocalStorageItem("timerSettings") || getDefaultSettings().timer;
    const storageVideoSettings = getLocalStorageItem("videoSettings") || getDefaultSettings().video;
    const storageMusicPlayerSettings = getLocalStorageItem("musicPlayerSettings") || getDefaultSettings().musicPlayer;

    setAmbienceSettings(storageAmbienceSettings);
    setTimerSettings(storageTimerSettings);
    setVideoSettings(storageVideoSettings);
    setMusicPlayerSettings(storageMusicPlayerSettings);

  }, []);

  return (
    <settingsContext.Provider value={{
      isTimerLocked,
      setIsTimerLocked,
      isSpotifyLocked,
      setIsSpotifyLocked,
      isAmbientLocked,
      setIsAmbientLocked,
      ambienceSettings,
      setAmbienceSettings,
      timerSettings,
      setTimerSettings,
      videoSettings,
      setVideoSettings,
      musicPlayerSettings,
      setMusicPlayerSettings,
      showAlert,
      setShowAlert,
      isBreaktime,
      setIsBreakTime,
    } as SettingsContextProps | any}>
      {children}
    </settingsContext.Provider>
  );
}
