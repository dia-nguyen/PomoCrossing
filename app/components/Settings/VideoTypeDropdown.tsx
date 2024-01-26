import { Select, SelectItem } from "@nextui-org/react";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { videos } from "../../lib/data";
import { saveToLocalStorage } from "../../lib/settings";

export default function VideoTypeDropdown() {
  const { setVideoSettings, videoSettings } = useContext(settingsContext);
  const videoSettingsRef = useRef(videoSettings);
  const { videoBackground } = videoSettingsRef.current;
  const [value, setValue] = useState<any>(new Set([videoBackground.value]));
  // TODO: fix type this value (sets)

  useEffect(() => {
    videoSettingsRef.current = videoSettings;
  }, [videoSettings]);

  useEffect(() => {
    if (value.currentKey) {
      const selectedVideo = videos.find(video => video.value === value.currentKey);
      if (selectedVideo) saveToLocalStorage(selectedVideo, videoSettingsRef.current, "videoSettings", "videoBackground", setVideoSettings);
    }
  }, [value, setVideoSettings, videoSettings]);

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
