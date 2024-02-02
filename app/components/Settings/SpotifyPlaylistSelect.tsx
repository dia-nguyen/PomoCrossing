"use client";

import { RadioGroup, Radio, cn, Spinner } from "@nextui-org/react";
import { Image } from "@nextui-org/react";
import { usePopulatePlaylists } from "@/app/lib/spotify";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export const PlaylistRadio = (props: any) => {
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
        labelWrapper: "ml-0 rounded-[3px] overflow-hidden"
      }}
    >
      {children}
    </Radio>
  );
};

export default function SpotifyPlaylistSelect() {
  const { setMusicPlayerSettings, musicPlayerSettings } = useContext(settingsContext);
  const musicPlayerSettingsRef = useRef(musicPlayerSettings);
  const { spotifyPlaylist } = musicPlayerSettingsRef.current;
  const { playlists } = usePopulatePlaylists(musicPlayerSettings.customSpotifyPlaylist);
  const [value, setValue] = useState<string>(spotifyPlaylist.id);
  const [isLoadingPlaylists, setIsLoadingPlaylists] = useState<boolean>(true);

  const formatDescription = (description: string) => {
    let formatDescription = description.replace("(PC)", "").toString();
    return new DOMParser().parseFromString(formatDescription, 'text/html').body.textContent;
  };

  useEffect(() => {
    musicPlayerSettingsRef.current = musicPlayerSettings;
  }, [musicPlayerSettings]);

  useEffect(() => {
    if (value) {
      const selectedPlaylist = playlists.find(playlist => playlist.id === value);
      if (selectedPlaylist) saveToLocalStorage(selectedPlaylist, musicPlayerSettingsRef.current, "musicPlayerSettings", "spotifyPlaylist", setMusicPlayerSettings);
    }
  }, [value, setMusicPlayerSettings]);


  useEffect(() => {
    if (playlists.length > 0) {
      setIsLoadingPlaylists(false);
    }
  }, [playlists]);

  if (isLoadingPlaylists) {
    return <div className="p-5 text-default-500 flex flex-col align-mid items-center justify-center"><Spinner size="sm" /> Loading playlists </div>;
  }

  return (
    <RadioGroup label="Backgrounds"
      classNames={{
        wrapper: "text-center grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-3 mb-16",
        label: "hidden"
      }}
      value={value}
      onValueChange={setValue}>

      {playlists.map((playlist) => (
        <span key={playlist.id}>
          <PlaylistRadio value={playlist.id}>
            <div className="overflow-hidden">
              <Image
                sizes="100vw"
                style={{
                  width: '100%',
                  height: 'auto',
                }}
                loading="lazy"
                radius="none"
                className="aspect-square hover:scale-110 transition-all ease-in-out duration-1000 w-full h-full object-cover"
                alt="NextUI hero Image"
                src={`${playlist.image}`}
              />
            </div>
          </PlaylistRadio>
          <div className="text-center w-full">
            <p className="text-sm line-clamp-2">{playlist.name}</p>
            <p className="text-2xs leading-tight text-default-300 line-clamp-2">{formatDescription(playlist.description)}</p>
          </div>
        </span>
      ))}


    </RadioGroup>
  );
}
