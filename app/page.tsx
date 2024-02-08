"use client";

import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimerDraggable from "./components/Timer/PomodoroTimerDraggable";
import Settings from "./components/Settings/Settings";
import SettingsProvider from "./components/SettingsProvider";
import YoutubeBackground from "./components/YoutubeBackground/YoutubeBackground";
import SpotifyDraggable from "./components/Spotify/SpotifyDraggable";
import DialogueModal from "./components/DialogueBubble/DialogueBubble";
import AmbientWidgetDraggable from "./components/AmbientSounds/AmbientWidgetDraggable";
import VideoEmbedBackground from "./components/VideoEmbedBackground/VideoEmbedBackground";

export default function App() {

  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed bg-black">
        <SettingsProvider>
          <DialogueModal/>
          <PomodoroTimerDraggable />
          <Settings />
          <AmbientWidgetDraggable/>
          <SpotifyDraggable/>
          <VideoEmbedBackground/>
          {/* <YoutubeBackground/> */}
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
