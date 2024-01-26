import { useContext } from "react";
import { settingsContext } from "../SettingsContext";

export default function YoutubeBackground() {
  const { videoSettings } = useContext(settingsContext);
  const { videoBackground} = videoSettings;

  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-[-1] overflow-hidden">
      <iframe
        src={`https://www.youtube.com/embed/${videoBackground.id}?controls=0&start=15&end=3600&showinfo=0&rel=0&autoplay=1&loop=1&playlist=${videoBackground.id}&mute=1`}
        allowFullScreen
        id="video-player"
        className="-translate-x-1/2 -translate-y-1/2 absolute box-border h-[56.25vw] left-1/2 min-h-full min-w-full pointer-events-none top-1/2 w-screen"></iframe>
    </div>
  );
}
