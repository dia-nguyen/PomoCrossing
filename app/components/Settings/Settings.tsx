
import { faSpotify } from "@fortawesome/free-brands-svg-icons";
import { faImages, faMusic, faStopwatch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Tab, Tabs, useDisclosure } from "@nextui-org/react";
import AmbientToggle from "./AmbientToggle";
import BackgroundCustomInput from "./BackgroundCustomInput";
import BackgroundSelect from "./BackgroundSelect";
import SettingsButton from "./SettingsButton";
import SpotifyCustomPlaylistInput from "./SpotifyCustomPlaylistInput";
import SpotifyNotice from "./SpotifyNotice";
import SpotifyPlayerSize from "./SpotifyPlayerSize";
import SpotifyPlayerToggle from "./SpotifyPlayerToggle";
import SpotifyPlaylistSelect from "./SpotifyPlaylistSelect";
import TimerLengthSliders from "./TimeLengthSlider";
import TimerDisplayAlertToggle from "./TimerDisplayAlertToggle";
import TimerDragLock from "./TimerDragLock";
import TimerExpandToggle from "./TimerExpandToggle";
import TimerSizeDropdown from "./TimerSizeDropdown";
import TimerSoundAlertToggle from "./TimerSoundAlertToggle";


const SETTINGS_ITEMS = [
  {
    title: "Timer",
    icon: faStopwatch,
    content: TimerSettings()
  },
  {
    title: "Background",
    icon: faImages,
    content: BackgroundSettings(),
  },
  {
    title: "Spotify",
    icon: faSpotify,
    content: SpotifySettings(),
  },
  {
    title: "Ambient",
    icon: faMusic,
    content: SoundSettings(),
  },
];


export default function Settings() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <SettingsButton handleClick={() => onOpen()} />
      <Modal backdrop="transparent" isOpen={isOpen} onOpenChange={onOpenChange} size="lg" className="text-default-700"
        scrollBehavior="inside"
        classNames={{
          backdrop: "backdrop-saturate-100",
          wrapper: "justify-end h-full p-5",
          base: "m-0 mx-0 sm:mx-0 h-full max-h-full"
        }}
        motionProps={{
          variants: {
            enter: {
              x: 0,
              opacity: 1,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            exit: {
              x: 100,
              opacity: 0,
              transition: {
                duration: 0.2,
                ease: "easeIn",
              },
            },
          }
        }}
      >
        <ModalContent>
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
      {SETTINGS_ITEMS.map((item) => (
        <Tab key={item.title} title={
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon icon={item.icon} />
            <span className="hidden sm:block">{item.title}</span>
          </div>
        } >
          {item.content}
        </Tab>
      ))}
    </Tabs>
  );
}


function TimerSettings() {
  return (
    <>
      <p className="text-default-300">Lengths</p>
      <TimerLengthSliders />

      <p className="text-default-300 mt-8">Display</p>
      <TimerSizeDropdown />
      <TimerDragLock />
      <TimerExpandToggle />

      <p className="text-default-300 mt-8">Notification</p>
      <TimerSoundAlertToggle />
      <TimerDisplayAlertToggle />

    </>
  );
}

function BackgroundSettings() {
  return (
    <>
      <BackgroundCustomInput />
      <BackgroundSelect />
    </>
  );
}

function SoundSettings() {
  return (
    <>
      <AmbientToggle />
    </>
  );
}

function SpotifySettings() {
  return (
    <>
      <SpotifyPlayerToggle />
      <SpotifyPlayerSize />
      <SpotifyCustomPlaylistInput />
      <SpotifyPlaylistSelect />
      <SpotifyNotice />
    </>
  );
}
