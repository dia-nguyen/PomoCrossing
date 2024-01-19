import { useContext } from "react";
import { settingsContext } from "./SettingsContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faRotateRight } from "@fortawesome/free-solid-svg-icons";
import { HandleClickType } from "../lib/types";

export default function TimerButton({ handleClick, label }: TimerButtonProps) {
  const { timerSize } = useContext(settingsContext);
  return (
    <button className={`${timerSize.value === "small" ? "text-3xl px-2 mx-2" : "text-2xl mx-3 mt-5"}`} onClick={() => handleClick()}>
      {label === "start" && <FontAwesomeIcon icon={faPlay} />}
      {label === "restart" && <FontAwesomeIcon icon={faRotateRight} />}
      {label === "pause" && <FontAwesomeIcon icon={faPause} />}
    </button>
  );

}

interface TimerButtonProps {
  handleClick: HandleClickType,
  label: string;
}