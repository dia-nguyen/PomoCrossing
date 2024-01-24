
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Tabs, Tab } from "@nextui-org/react";
import SettingsButton from "./SettingsButton";
import TimerSizeDropdown from "./TimerSizeDropdown";
import VideoTypeDropdown from "./VideoTypeDropdown";
import TimerLengthSliders from "./TimeLengthSlider";
import TimerDragLock from "./TimerDragLock";
import SpotifyPlaylistDropdown from "./SpotifyPlaylistDropdown";
import SpotifyPlayerSize from "./SpotifyPlayerSize";
import SpotifyPlayerToggle from "./SpotifyPlayerToggle";
import AmbientToggle from "./AmbientToggle";
import TimerExpandToggle from "./TimerExpandToggle";

export default function Settings() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <SettingsButton handleClick={() => onOpen()} />
      <Modal backdrop="blur" isOpen={isOpen} onOpenChange={onOpenChange} size="sm" className="text-default-700"
        classNames={{
          backdrop: "backdrop-blur backdrop-saturate-100",
        }}
      >
        <ModalContent className="min-h-[470px]">
          {() => (
            <>
              <ModalHeader>Settings</ModalHeader>
              <ModalBody>
                <SettingsTabs />
              </ModalBody>
              <ModalFooter />
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}


export function SettingsTabs() {
  return (
    <Tabs aria-label="Settings" variant="underlined" fullWidth classNames={{ "panel": "grid gap-3" }}>
      <Tab key="timer" title="Timer" >
        <TimerLengthSliders />
        <TimerDragLock />
        <TimerExpandToggle />
        <TimerSizeDropdown />
      </Tab>

      <Tab key="background" title="Background">
        <VideoTypeDropdown />
      </Tab>

      <Tab key="playlist" title="Audio">
        <p className="text-xs text-center py-4 border rounded">
          To access full playlist <a className="text-green-500" href="https://accounts.spotify.com/en/login" target="_blank">login to Spotify</a> then refresh
          <br />
          <span className="text-neutral-400">
            (Only available for premium users on Desktop)
          </span>
        </p>
        <SpotifyPlaylistDropdown />
        <SpotifyPlayerToggle />
        <SpotifyPlayerSize />
        <AmbientToggle />
      </Tab>

      <Tab key="about" title="About">
        <div className="text-xs text-center">
          <p>Youtube video loops by <a href="https://www.youtube.com/@ChillCrossingHour" target="_blank" className="text-primary">@ChillCrossingHour</a></p>
        </div>
      </Tab>

    </Tabs>
  );
}
