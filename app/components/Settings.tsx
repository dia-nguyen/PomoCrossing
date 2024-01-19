
import SettingsButton from "./SettingsButton";
import TimerSizeDropdown from "./TimerSizeDropdown";
import VideoTypeDropdown from "./VideoTypeDropdown";
import TimerLengthSliders from "./TimeLengthSlider";
import TimerDragLock from "./TimerDragLock";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@nextui-org/react";

export default function Settings() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <SettingsButton handleClick={() => onOpen()} />
      <Modal backdrop="blur" isOpen={isOpen} onOpenChange={onOpenChange} size="sm"
      classNames={{
        backdrop: "backdrop-blur backdrop-saturate-100",
      }}
      >
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Settings</ModalHeader>
              <ModalBody>
                <TimerLengthSliders/>
                <TimerDragLock/>
                <TimerSizeDropdown/>
                <VideoTypeDropdown/>
              </ModalBody>
              <ModalFooter />
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

