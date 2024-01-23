"use client";
import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimerDraggable from "./components/PomodoroTimerDraggable";
import Settings from "./components/Settings";
import SettingsProvider from "./components/SettingsProvider";
import YoutubeBackground from "./components/YoutubeBackground";
import SpotifyWidget from "./components/SpotifyWidget";
import SpotifyDraggable from "./components/SpotifyDraggable";
import AmbientSounds from "./components/AmbientSounds";

export default function App() {
  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed bg-black">
        <SettingsProvider>
          <PomodoroTimerDraggable />
          <YoutubeBackground/>
          <Settings />

          {/* <AmbientSounds/> */}
          <SpotifyDraggable/>
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
