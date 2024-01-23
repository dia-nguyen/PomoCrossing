import { Select, SelectItem } from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { VIDEOS_DATA as videos } from "../lib/data";
import { saveToLocalStorage } from "../lib/settings";

export default function VideoTypeDropdown() {
  const { setVideoBackground, videoBackground } = useContext(settingsContext);
  const [value, setValue] = useState<any>(new Set([videoBackground.value]));
  // TODO: fix type this value (sets)

  useEffect(() => {
    if (value.currentKey) {
      const selectedVideo = videos.find(video => video.value === value.currentKey);
      if (selectedVideo) saveToLocalStorage(selectedVideo, "videoBackground", setVideoBackground);
    }
  }, [value, setVideoBackground]);

  return (
    <>
      <Select
        label="Background"
        placeholder={videoBackground.label}
        selectedKeys={value}
        className="w-full"
        onSelectionChange={setValue}
      >
        {videos.map((video) => (
          <SelectItem key={video.value} value={video.value}>
            {video.label}
          </SelectItem>
        ))}
      </Select>
    </>
  );
}
