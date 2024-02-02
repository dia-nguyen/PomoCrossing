import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import { HandleClickProps } from "../../lib/types";

export default function SettingsButton({ handleClick } : HandleClickProps) {
  return (
    <button className="fixed p-5 top-0 right-0 text-default-100 text-2xl z-10" onClick={() => handleClick()} aria-label="Settings Cogwheel">
      <FontAwesomeIcon icon={faGear} />
    </button>
  );
}

