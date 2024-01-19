"use client";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
const BACKGROUND_URL = process.env.S3_URL;

export default function VideoBackground(){
  const { videoBackground } = useContext(settingsContext);

  return (
     <div className="fixed top-0 left-0 w-screen h-screen z-[-1]">
      <video className="w-full h-full absolute inset-0 object-cover" key={videoBackground.label} loop autoPlay muted>
        <source src={`${BACKGROUND_URL}study-${videoBackground}.mp4`}  type="video/mp4" />
      </video>
    </div>
  )
}