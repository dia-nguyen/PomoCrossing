import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export default function SpotifyPlayerSize() {
  const { musicPlayerSettings, setMusicPlayerSettings} = useContext(settingsContext);
  const { isExpanded } = musicPlayerSettings;

  return (
    <Switch
      aria-label="Expand Spotify Player"
      isSelected={isExpanded}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isExpanded, musicPlayerSettings, "musicPlayerSettings", "isExpanded", setMusicPlayerSettings)}

    >
      <label className="text-small">Expand Spotify Player</label>
    </Switch>
  );
}