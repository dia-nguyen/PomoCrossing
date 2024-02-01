import Draggable from "react-draggable";
import SpotifyWidget from "./SpotifyWidget";
import { useContext, useState } from "react";
import { settingsContext } from "../SettingsContext";
import { faExpand, faCompress, faLock, faLockOpen, faArrowsUpDownLeftRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Tooltip } from "@nextui-org/react";
import { saveToLocalStorage } from "../../lib/settings";

export default function SpotifyDraggable() {
  const { musicPlayerSettings, isSpotifyLocked } = useContext(settingsContext);
  const { spotifyPlaylist, isExpanded, isHidden } = musicPlayerSettings;

  if (isHidden) return "";

  return (
    <Draggable bounds="parent" cancel="button" disabled={isSpotifyLocked}>
      <div className={`z-10
        group fixed bottom-0 left-0  p-5 w-fit h-fit cursor-move border border-transparent rounded-lg opacity-100 transition-opacity ease-in
        ${isSpotifyLocked ? "" : "hover:opacity-100"}
      `}>
        <div className={`absolute top-0 right-0 w-full ${isExpanded ? "h-[50px]" : "h-[15px]"}`} />
        <SpotifyWidget link={`https://open.spotify.com/playlist/${spotifyPlaylist.id}`} wide={!isExpanded} classNames="group-hover:drop-shadow-lg" />
        <SpotifyQuickSettings isSpotifyExpanded={isExpanded} isSpotifyLocked={isSpotifyLocked} />
      </div>
    </Draggable>
  );
}

function SpotifyQuickSettings({ isSpotifyExpanded, isSpotifyLocked }: SpotifyQuickSettingsProps) {
  const { musicPlayerSettings, setMusicPlayerSettings, setIsSpotifyLocked } = useContext(settingsContext);
  const { isExpanded } = musicPlayerSettings;

  return (
    <div className="group-hover:opacity-70 opacity-0 text-default-100 transition-opacity ease-in-out grid gap-1 absolute top-5 -right-2">
      <div className="pointer-events-none">
        <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
      </div>

      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isSpotifyExpanded ? "expanded" : "collapsed"}>
        <button onClick={() => saveToLocalStorage(!isExpanded, musicPlayerSettings, "musicPlayerSettings", "isExpanded", setMusicPlayerSettings)} aria-label="Music Player Expand">
          <FontAwesomeIcon icon={isExpanded ? faExpand : faCompress} />
        </button>
      </Tooltip>

      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isSpotifyLocked ? "locked" : "unlocked"}>
        <button onClick={() => setIsSpotifyLocked((prev: boolean) => !prev)} aria-label="Music Player Lock">
          <FontAwesomeIcon icon={isSpotifyLocked ? faLock : faLockOpen} />
        </button>
      </Tooltip>
    </div>
  );
}

interface SpotifyQuickSettingsProps {
  isSpotifyExpanded: boolean,
  isSpotifyLocked: boolean,
}