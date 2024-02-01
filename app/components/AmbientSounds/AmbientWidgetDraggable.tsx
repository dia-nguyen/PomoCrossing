import { useContext, useEffect, useState } from "react";
import Draggable from "react-draggable";
import { settingsContext } from "../SettingsContext";
import AmbientSounds from "./AmbientSounds";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Tooltip } from "@nextui-org/react";
import { faLock, faLockOpen, faArrowsUpDownLeftRight } from "@fortawesome/free-solid-svg-icons";


export default function AmbientWidgetDraggable() {
  const { ambienceSettings } = useContext(settingsContext);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { isHidden } = ambienceSettings;

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  });

  if(isHidden) return "";
  return (
    <Draggable cancel="#no-drag" bounds="parent">
      <div className={`z-10 group
        fixed top-0 left-0 p-5 w-[340px] h-fit cursor-move border border-transparent rounded-lg text-default-100
        ${isHidden ? "" : "hover:drop-shadow-lg"}`}
      >
        {isLoading ? "" : (<AmbientSounds />)}
        <AmbientQuickSettings />
      </div>
    </Draggable>
  );
}


function AmbientQuickSettings() {
  const { isAmbientLocked, setIsAmbientLocked } = useContext(settingsContext);

  return (
    <div className="group-hover:opacity-80 opacity-0 text-default-100 transition-opacity ease-in-out grid gap-1 absolute top-3 -right-3">
      <div className="pointer-events-none">
        <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
      </div>
      <Tooltip placement="right-end" classNames={{ content: "text-default-100 bg-[rgba(255,255,255,0.5)]" }} content={isAmbientLocked ? "locked" : "unlocked"}>
        <button onClick={() => setIsAmbientLocked((prev: boolean) => !prev)} aria-label="Ambient Widget Lock">
          <FontAwesomeIcon icon={isAmbientLocked ? faLock : faLockOpen} />
        </button>
      </Tooltip>
    </div>
  );
}
