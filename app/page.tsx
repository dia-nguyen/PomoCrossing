"use client";
import { NextUIProvider } from "@nextui-org/react";
import PomodoroTimer from "./components/PomodoroTimer";
import Settings from "./components/Settings";
import SettingsProvider from "./components/SettingsProvider";
import YoutubeBackground from "./components/YoutubeBackground";

export default function App() {
  return (
    <NextUIProvider>
      <main className="w-full h-screen grid fixed bg-black">
        <SettingsProvider>
          <PomodoroTimer />
          <YoutubeBackground/>
          <Settings />
        </SettingsProvider>
      </main>
    </NextUIProvider>
  );
}
