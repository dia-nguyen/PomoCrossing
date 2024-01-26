"use client";

import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimerDraggable from "./components/Timer/PomodoroTimerDraggable";
import Settings from "./components/Settings/Settings";
import SettingsProvider from "./components/SettingsProvider";
import YoutubeBackground from "./components/YoutubeBackground/YoutubeBackground";
import SpotifyDraggable from "./components/Spotify/SpotifyDraggable";
import AmbientSounds from "./components/AmbientSounds/AmbientSounds";
import DialogueModal from "./components/DialogueBubble/DialogueBubble";
import AmbientWidgetDraggable from "./components/AmbientSounds/AmbientWidgetDraggable";

export default function App() {

  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed bg-primary-800">
        <SettingsProvider>
          <DialogueModal/>
          <PomodoroTimerDraggable />
          <Settings />
          <AmbientWidgetDraggable/>
          <SpotifyDraggable/>
          <YoutubeBackground/>
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
