import { Select, SelectItem, Tooltip } from "@nextui-org/react";
import { useContext, useEffect, useRef, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { playlists } from "../../lib/data";
import { saveToLocalStorage } from "../../lib/settings";

export default function SpotifyPlaylistDropdown() {
  const { musicPlayerSettings, setMusicPlayerSettings } = useContext(settingsContext);
  const musicPlayerSettingsRef = useRef(musicPlayerSettings);
  const { spotifyPlaylist } = musicPlayerSettingsRef.current;
  const [value, setValue] = useState<any>(new Set([spotifyPlaylist.value]));
  // TODO: fix type this value (sets)

  useEffect(() => {
    musicPlayerSettingsRef.current = musicPlayerSettings;
  }, [musicPlayerSettings]);


  useEffect(() => {
    if (value.currentKey) {
      const selectedPlaylist = playlists.find(playlist => playlist.value === value.currentKey);
      if (selectedPlaylist) saveToLocalStorage(selectedPlaylist, musicPlayerSettingsRef.current, "musicPlayerSettings", "spotifyPlaylist", setMusicPlayerSettings);
    }
  }, [value, setMusicPlayerSettings]);

  return (
    <Select
      label="Spotify Playlist"
      placeholder={spotifyPlaylist.label}
      selectedKeys={value}
      className="w-full"
      onSelectionChange={setValue}
    >
      {playlists.map((playlist) => (
        <SelectItem key={playlist.value} value={playlist.value}>
          {playlist.label}
        </SelectItem>
      ))}
    </Select>
  );
}
