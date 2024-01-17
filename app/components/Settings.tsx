
import SettingsButton from "./SettingsButton";
import TimerSizeDropdown from "./TimerSizeDropdown";
import VideoTypeDropdown from "./VideoTypeDropdown";
import TimerLengthSlider from "./TimeLengthSlider";
import TimerDragLock from "./TimerDragLock";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@nextui-org/react";

export default function Settings() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <SettingsButton handleClick={() => onOpen()} />
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="sm">
        <ModalContent>
          {() => (
            <>
              <ModalHeader>Settings</ModalHeader>
              <ModalBody>
                <TimerLengthSlider/>
                <TimerSizeDropdown/>
                <VideoTypeDropdown/>
                <TimerDragLock/>
              </ModalBody>
              <ModalFooter />
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

