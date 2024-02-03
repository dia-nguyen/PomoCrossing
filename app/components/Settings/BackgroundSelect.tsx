import React, { lazy } from "react";
import { RadioGroup, Radio, cn, Spinner } from "@nextui-org/react";
import { Image } from "@nextui-org/react";
import { videos } from "@/app/lib/data";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

const PREVIEW_URL = "https://pomocrossing.s3.us-west-1.amazonaws.com/bg-preview";

export const BackgroundRadio = (props: any) => {

  const { children, ...otherProps } = props;

  return (
    <Radio
      {...otherProps}
      classNames={{
        base: cn(
          "inline-flex m-0 bg-content1 max-w-full hover:bg-content2 items-center justify-between aspect-video",
          "w-full p-0 cursor-pointer border-transparent opacity-80 hover:opacity-100 transition-opacity duration-500 ease-in-out rounded-lg gap-2 border-5",
          "data-[selected=true]:border-primary data-[selected=true]:opacity-100",
        ),
        wrapper: "hidden",
        labelWrapper: "ml-0 w-full h-full rounded-[3px] overflow-hidden",
        label: "w-full h-full"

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
        wrapper: "grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-center",
        label: "hidden",
      }}
      value={value}
      onValueChange={setValue}>

      {videos.map((video) => (
        <span key={video.value}>
          <BackgroundRadio value={video.value} >
            <Image
              sizes="100vw"
              style={{
                width: 'auto',
                height: 'auto',
              }}
              loading="lazy"
              radius="none"
              className=" hover:scale-110 transition-all ease-in-out duration-1000 object-cover object-center aspect-video"
              alt={video.label}
              src={`${PREVIEW_URL}/${video.value}.png`}
            />
            {/* </div> */}
          </BackgroundRadio>
          <div className="text-center w-full">
            {video.label}
          </div>
        </span>
      ))}


    </RadioGroup>
  );
}
