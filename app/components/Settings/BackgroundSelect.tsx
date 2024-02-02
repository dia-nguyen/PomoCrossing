import React from "react";
import { RadioGroup, Radio, cn } from "@nextui-org/react";
import { Image } from "@nextui-org/react";
import { videos } from "@/app/lib/data";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export const BackgroundRadio = (props: any) => {

  const { children, ...otherProps } = props;

  return (
    <Radio
      {...otherProps}
      classNames={{
        base: cn(
          "inline-flex m-0 bg-content1 hover:bg-content2 items-center justify-between",
          "w-full p-0 cursor-pointer border-transparent opacity-80 hover:opacity-100 transition-opacity duration-500 ease-in-out rounded-lg gap-2 border-5",
          "data-[selected=true]:border-primary data-[selected=true]:opacity-100"
        ),
        wrapper: "hidden",
        labelWrapper: "ml-0"
      }}
    >
      {children}
    </Radio>
  );
};

export default function BackgroundSelect() {
  const { setVideoSettings, videoSettings } = useContext(settingsContext);
  const videoSettingsRef = useRef(videoSettings);
  const { videoBackground } = videoSettingsRef.current;
  const [value, setValue] = useState<string>(videoBackground.value);

  useEffect(() => {
    videoSettingsRef.current = videoSettings;
  }, [videoSettings]);

  useEffect(() => {
    if (value) {
      const selectedVideo = videos.find(video => video.value === value);
      if (selectedVideo) saveToLocalStorage(selectedVideo, videoSettingsRef.current, "videoSettings", "videoBackground", setVideoSettings);
    }
  }, [value, setVideoSettings]);

  return (
    <RadioGroup label="Backgrounds"
      classNames={{
        wrapper: "grid grid-cols-2 gap-y-10 text-center",
        label: "hidden"
      }}
      value={value}
      onValueChange={setValue}>

      {videos.map((video) => (
        <BackgroundRadio value={video.value} key={video.value}>
          <div className="overflow-hidden rounded">
            <Image
              width={400}
              height={300}
              className="rounded hover:scale-110 transition-all ease-in-out duration-1000"
              alt="NextUI hero Image"
              src={`/bg-preview/${video.value}.png`}
            />
          </div>
          <div className="absolute mt-2 text-center w-full">
            {video.label}
          </div>
        </BackgroundRadio>
      ))}


    </RadioGroup>
  );
}
