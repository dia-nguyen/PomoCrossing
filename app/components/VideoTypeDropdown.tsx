import { Select, SelectItem } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { VideoBackground } from "../lib/types";
import { capitalize } from "../lib/helpers";

export default function VideoTypeDropdown() {
  const backgrounds: VideoBackground[] = ["library", "winter", "cafe"];
  const { setVideoBackground, videoBackground } = useContext(settingsContext);

  return (
    <Select
      label="Background"
      className="w-full"
      placeholder={capitalize(videoBackground)}
    >
      {backgrounds.map((background) => (
        <SelectItem key={background} value={background} onClick={() => setVideoBackground(background)}>
          {capitalize(background)}
        </SelectItem>
      ))}
    </Select>
  );
}