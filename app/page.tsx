"use client";
import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimer from "./components/PomodoroTimer";
import Settings from "./components/Settings";
import SettingsProvider from "./components/SettingsProvider";
import VideoBackground from "./components/VideoBackground";
import YoutubeBackground from "./components/YoutubeBackground";

export default function Home() {
  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed">
        <SettingsProvider>
          <PomodoroTimer />
          <YoutubeBackground/>
          {/* <VideoBackground /> */}
          <Settings />
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
