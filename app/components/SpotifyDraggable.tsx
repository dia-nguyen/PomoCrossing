import Draggable from "react-draggable";
import SpotifyWidget from "./SpotifyWidget";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { faExpand, faCompress, faLock, faLockOpen } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Tooltip } from "@nextui-org/react";

export default function SpotifyDraggable() {
  const { spotifyPlaylist, isSpotifyExpanded, isSpotifyLocked } = useContext(settingsContext);
  return (
    <Draggable bounds="parent" cancel="button" disabled={isSpotifyLocked}>
      <div className={`group p-5 bottom-0 left-0 right-0 fixed w-fit h-fit cursor-move ${isSpotifyLocked ? "" : "hover:border-[rgba(255,255,255,0.1)]"} border border-transparent rounded-lg`}>
        <div className={`absolute top-0 right-0 w-full ${isSpotifyExpanded ? "h-[50px]" : "h-[15px]"}`}></div>
        <SpotifyWidget link={`https://open.spotify.com/playlist/${spotifyPlaylist.id}`} wide={!isSpotifyExpanded} />

        <SpotifyQuickSettings isSpotifyExpanded={isSpotifyExpanded} isSpotifyLocked={isSpotifyLocked} />
      </div>
    </Draggable>
  );
}

function SpotifyQuickSettings({ isSpotifyExpanded, isSpotifyLocked }: SpotifyQuickSettingsProps) {
  const { setIsSpotifyExpanded, setIsSpotifyLocked } = useContext(settingsContext);

  return (
    <div className="group-hover:opacity-80 opacity-0 text-white transition-opacity ease-in-out grid gap-1 absolute top-0 -right-7">
      <Tooltip placement="right-end" content={isSpotifyExpanded ? "collapse player" : "expand player"}>
        <button onClick={() => setIsSpotifyExpanded((prev: boolean) => !prev)}>
          <FontAwesomeIcon icon={isSpotifyExpanded ? faCompress : faExpand} />
        </button>
      </Tooltip>

      <Tooltip placement="right-end" content={isSpotifyLocked ? "unlock player" : "lock player"}>
        <button onClick={() => setIsSpotifyLocked((prev: boolean) => !prev)} >
          <FontAwesomeIcon icon={isSpotifyLocked ? faLockOpen : faLock} />
        </button>
      </Tooltip>
    </div>
  );
}

interface SpotifyQuickSettingsProps {
  isSpotifyExpanded: boolean,
  isSpotifyLocked: boolean,
}