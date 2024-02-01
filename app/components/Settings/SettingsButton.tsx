import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import { HandleClickProps } from "../../lib/types";

export default function SettingsButton({ handleClick } : HandleClickProps) {
  return (
    <button className="fixed top-10 right-10 text-default-100 text-2xl z-10" onClick={() => handleClick()} aria-label="Settings Cogwheel">
      <FontAwesomeIcon icon={faGear} />
    </button>
  );
}

