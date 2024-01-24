"use client";

import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimerDraggable from "./components/PomodoroTimerDraggable";
import Settings from "./components/Settings";
import SettingsProvider from "./components/SettingsProvider";
import YoutubeBackground from "./components/YoutubeBackground";
import SpotifyDraggable from "./components/SpotifyDraggable";
import AmbientSounds from "./components/AmbientSounds";
import { useEffect, useState } from "react";
import AmbientWidgetDraggable from "./components/AmbientWidgetDraggable";
import Alert from "./components/Alert";

export default function App() {

  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed bg-black">
        <SettingsProvider>
          <PomodoroTimerDraggable />
          <Alert/>
          <YoutubeBackground/>
          <Settings />
          <AmbientWidgetDraggable/>
          <SpotifyDraggable/>
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
