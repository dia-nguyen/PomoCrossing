import { saveToLocalStorage } from "@/app/lib/settings";
import { Input } from "@nextui-org/react";
import { useContext, useEffect, useMemo, useState } from "react";
import { settingsContext } from "../SettingsContext";

export default function SpotifyCustomPlaylistInput() {
  const { setMusicPlayerSettings, musicPlayerSettings } = useContext(settingsContext);
  const { customSpotifyPlaylist } = musicPlayerSettings;
  const [value, setValue] = useState<string>(customSpotifyPlaylist);

  const isInvalid = useMemo(() => {
    const regex = /https:\/\/open\.spotify\.com\/(playlist|album)\/([a-zA-Z0-9]+)(?:\?si=[a-zA-Z0-9]+)?/;

    const validateUrl = (value: string) => value.match(regex);

    if (value === "") return false;
    return validateUrl(value) ? false : true;
  }, [value]);


  useEffect(() => {
    if (!isInvalid) {
      saveToLocalStorage(value, musicPlayerSettings, "musicPlayerSettings", "customSpotifyPlaylist", setMusicPlayerSettings);
    }
  }, [value, isInvalid, setMusicPlayerSettings]);

  return (
    <Input placeholder="Playlist URL" label="Custom Spotify Playlist"
      value={value}
      onValueChange={setValue}
      errorMessage={isInvalid && "Please enter a valid playlist"}
      isInvalid={isInvalid}
      color={isInvalid ? "danger" : "default"} />
  );
}