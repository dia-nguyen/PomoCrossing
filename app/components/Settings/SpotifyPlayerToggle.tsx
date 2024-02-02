import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { saveToLocalStorage } from "../../lib/settings";

export default function SpotifyPlayerToggle() {
  const { musicPlayerSettings, setMusicPlayerSettings} = useContext(settingsContext);
  const { isHidden } = musicPlayerSettings;

  return (
    <Switch
      aria-label="Display Spotify Player"
      isSelected={!isHidden}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isHidden, musicPlayerSettings, "musicPlayerSettings", "isHidden", setMusicPlayerSettings)}

    >
      <label className="text-small">Spotify Widget</label>
    </Switch>
  );
}