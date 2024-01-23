import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { saveToLocalStorage } from "../lib/settings";

export default function SpotifyPlayerSize() {
  const { isSpotifyExpanded, setIsSpotifyExpanded } = useContext(settingsContext);

  return (
    <Switch
      aria-label="Expand Player"
      isSelected={isSpotifyExpanded}
      className="max-w-full flex-row-reverse justify-between"
      onValueChange={() => saveToLocalStorage(!isSpotifyExpanded, "isSpotifyExpanded", setIsSpotifyExpanded)}

    >
      <label className="text-small">Expand Player</label>
    </Switch>
  );
}