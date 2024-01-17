"use client";
import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimer from "./components/PomodoroTimer";
import Settings from "./components/Settings";
import SettingsProvider from "./components/SettingsProvider";
import VideoBackground from "./components/VideoBackground";

export default function Home() {
  return (
    <NextUIProvider>
      <main className="w-full h-screen grid">
        <SettingsProvider>
          <PomodoroTimer />
          <VideoBackground />
          <Settings />
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
