import { saveToLocalStorage } from "@/app/lib/settings";
import { Input } from "@nextui-org/react";
import { useContext, useEffect, useMemo, useState } from "react";
import { settingsContext } from "../SettingsContext";

export default function BackgroundCustomInput() {
  const { setVideoSettings } = useContext(settingsContext);
  const [value, setValue] = useState<string>("");

  const isInvalid = useMemo(() => {
    const regex = /^(https:\/\/www\.youtube\.com\/watch\?v=[a-zA-Z0-9_-]+|https:\/\/youtu\.be\/[a-zA-Z0-9_-]+)$/;

    const validateUrl = (value: string) => value.match(regex);

    if (value === "") return false;
    return validateUrl(value) ? false : true;
  }, [value]);


  useEffect(() => {
    if (!isInvalid && value !== "") {
      const youtubeId = value.match(/(?:https:\/\/www\.youtube\.com\/watch\?v=|https:\/\/youtu\.be\/)([a-zA-Z0-9_-]+)/)?.[1];

      const newVideo = {
        videoBackground: {
          id: youtubeId,
          label: 'Custom Youtube Video',
          value: 'custom-video'
        }
      };

      saveToLocalStorage(value, newVideo, "videoSettings", "customVideoBackgroud", setVideoSettings);
    }
  }, [value, isInvalid, setVideoSettings]);

  return (
    <Input placeholder="Youtube Video URL" label="Custom Youtube Video"
      value={value}
      onValueChange={setValue}
      errorMessage={isInvalid && "Please enter a valid youtube video url"}
      isInvalid={isInvalid}
      color={isInvalid ? "danger" : "default"} />
  );
}