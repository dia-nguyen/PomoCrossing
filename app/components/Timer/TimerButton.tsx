import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faRotateRight } from "@fortawesome/free-solid-svg-icons";
import { HandleClickType } from "../../lib/types";

export default function TimerButton({ handleClick, label }: TimerButtonProps) {
  const { timerSettings } = useContext(settingsContext);
  const { isExpanded, timerSize } = timerSettings;

  const icons = {
    "start": faPlay,
    "restart": faRotateRight,
    "pause": faPause,
  };
  const icon = icons[label as keyof typeof icons];

  const expandedSizes = {
    "xlarge": "3xl mx-3 mt-5",
    "large": "3xl mx-3 mt-5",
    "default": "3xl mx-3 mt-5",
    "medium": "2xl mx-3 mt-5",
    "small": "2xl mx-3 mt-5",
  };

  const collapsedSizes = {
    "xlarge": "4xl pl-10",
    "large": "3xl pl-10",
    "default": "3xl pl-10",
    "medium": "xl pl-5",
    "small": "2xl pl-5",
  }

  const expandSize = expandedSizes[timerSize.value as keyof typeof expandedSizes];
  const collapsedSize = collapsedSizes[timerSize.value as keyof typeof collapsedSizes];

  return (
    <button className={`text-${isExpanded ? expandSize : collapsedSize}`} aria-label={label} onClick={() => handleClick()}>
      <FontAwesomeIcon icon={icon} className="drop-shadow-sm" />
    </button>
  );

}

interface TimerButtonProps {
  handleClick: HandleClickType,
  label: string;
}