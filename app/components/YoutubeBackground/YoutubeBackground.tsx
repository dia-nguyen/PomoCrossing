import { useContext, useEffect, useState } from "react";
import { settingsContext } from "../SettingsContext";

export default function YoutubeBackground() {
  const { videoSettings } = useContext(settingsContext);
  const { videoBackground} = videoSettings;
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  });

  return (
    <div className={`fixed top-0 left-0 w-screen h-screen overflow-hidden transition-opacity ease-in duration-1000 ${isLoading ? "opacity-0" : "opacity-100"}`}>
      <div className="fixed w-full h-full bg-[rgba(0,0,0,0.0.5)] z-10 top-0 inset-0"></div>
      <iframe
        src={`https://www.youtube.com/embed/${videoBackground.id}?controls=0&start=15&end=3600&showinfo=0&rel=0&autoplay=1&loop=1&playlist=${videoBackground.id}&mute=1`}
        allowFullScreen
        aria-label="Youtube Player"
        id="video-player"
        className="-translate-x-1/2 -translate-y-1/2 absolute box-border h-[56.25vw] left-1/2 min-h-full min-w-full pointer-events-none top-1/2 w-screen"></iframe>
    </div>
  );
}

