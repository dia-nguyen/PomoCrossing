import "./DialogueBubble.css";
import { ChildrenProps } from "../../lib/types";
import { useContext } from "react";
import { settingsContext } from "../SettingsContext";
import Image from "next/image";

export default function DialogueContainer() {
  const { setShowAlert, showAlert, isBreaktime } = useContext(settingsContext);
  const message = isBreaktime ? "Good Job, let's take a break!" : "Ready? Let's get to work!";

  return (
    <>
      {showAlert && (
        <span onClick={() => setShowAlert(false)} className="cursor-pointer fixed z-50">
          <DialogueBubble>{message}</DialogueBubble>
        </span>
      )}
    </>);
}

function DialogueBubble({ children }: ChildrenProps) {
  return (
    <div className="flex w-screen h-[100dvh] fixed pb-10 justify-center items-end backdrop-blur-sm">
      <div className="dialogue">
        <div className="dialogue-blobs">
          <div className="dialogue-blob-top"></div>
          <div className="dialogue-blob-bottom"></div>
          <div className="dialogue-text">
            <p>
              {children}
            </p>
          </div>
        </div>
        <div className="dialogue-character-wrap">
          <div className="dialogue-character bg-primary">
            <span>Pomo Crossing</span>
          </div>
        </div>
        <Image src="./icons/arrow.svg" className="arrow" alt="arrow" width={45} height={25} />
      </div>

    </div>
  );
}
