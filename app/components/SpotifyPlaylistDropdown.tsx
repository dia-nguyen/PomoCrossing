import { Select, SelectItem, Tooltip } from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { SPOTIFY_PLAYLIST_DATA as playlists } from "../lib/data";
import { saveToLocalStorage } from "../lib/settings";

export default function SpotifyPlaylistDropdown() {
  const { setSpotifyPlaylist, spotifyPlaylist } = useContext(settingsContext);
  const [value, setValue] = useState<any>(new Set([spotifyPlaylist.value]));
  // TODO: fix type this value (sets)

  useEffect(() => {
    if (value.currentKey) {
      const selectedPlaylist = playlists.find(playlist => playlist.value === value.currentKey)
      if (selectedPlaylist) saveToLocalStorage(selectedPlaylist, "spotifyPlaylist", setSpotifyPlaylist);
    }
  }, [value, setSpotifyPlaylist]);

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
