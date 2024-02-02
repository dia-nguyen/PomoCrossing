import useSound from "use-sound";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Button, Popover, PopoverContent, PopoverTrigger, Select, SelectItem, Slider } from "@nextui-org/react";
import { ambientSounds } from "../../lib/data";
import { saveToLocalStorage } from "../../lib/settings";
import { settingsContext } from "../SettingsContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay, faVolumeLow, faVolumeOff } from "@fortawesome/free-solid-svg-icons";
import { faVolumeHigh } from "@fortawesome/free-solid-svg-icons/faVolumeHigh";

const AMBIENT_URL = "https://pomocrossing.s3.us-west-1.amazonaws.com/ambient";

export default function AmbientSounds() {
  const { ambienceSettings, setAmbienceSettings } = useContext(settingsContext);
  const ambienceSettingsRef = useRef(ambienceSettings);
  const [value, setValue] = useState<any>(new Set([]));
  const [playSound, { sound, stop }] = useSound(`${AMBIENT_URL}/${ambienceSettingsRef.current.currentSound.id}.mp3`,{ loop: true });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentVolume, setCurrentVolume] = useState<number>(0.5);

  const playAmbientSound = () => {
    playSound();
    setIsPlaying(true);
  };

  const stopAmbientSound = useCallback(() => {
    sound.stop();
    setIsPlaying(false);
  }, [sound]);

  useEffect(() => {
    ambienceSettingsRef.current = ambienceSettings;
    setValue([ambienceSettingsRef.current.currentSound.id]);
  }, [ambienceSettings]);

  useEffect(() => {
    if (value.currentKey) {
      const selectedSound = ambientSounds.find(sound => sound.id === value.currentKey);
      if (selectedSound) {
        stopAmbientSound();
        saveToLocalStorage(selectedSound, ambienceSettingsRef.current, "ambienceSettings", "currentSound", setAmbienceSettings);
      }
    }
  }, [value, setAmbienceSettings, stopAmbientSound]);

  return (
    <div id="no-drag" className="grid gap-3">
      <div className="flex gap-2 items-center">
        <Select
          aria-label="Ambient Sound"
          size="sm"
          classNames={{ trigger: "min-h-unit-10 h-10", selectorIcon: "text-primary-300", listboxWrapper: "text-default-500" }}
          startContent={<FontAwesomeIcon className="text-primary-300" icon={ambienceSettingsRef.current.currentSound.icon} />}
          placeholder={ambienceSettingsRef.current.currentSound.label}
          selectedKeys={value}
          onSelectionChange={setValue}
        >
          {ambientSounds.map((sound) => (
            <SelectItem key={sound.id} value={sound.id}>
              {sound.label}
            </SelectItem>
          ))}
        </Select>

        {isPlaying ? (
          <Button isIconOnly color="primary" aria-label="Stop Ambient Sound" onClick={() => stopAmbientSound()}>
            <FontAwesomeIcon icon={faPause} />
          </Button>
        ) : (
          <Button isIconOnly color="primary" aria-label="Play Ambient Sound" onClick={() => playAmbientSound()}>
            <FontAwesomeIcon icon={faPlay} />
          </Button>
        )}

        <Popover placement="top">
          <PopoverTrigger>
            <Button isIconOnly color="primary" aria-label="Play Ambient Sound">
              <FontAwesomeIcon icon={currentVolume === 0 ? faVolumeOff : currentVolume < 0.4 ? faVolumeLow : faVolumeHigh} />
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <Slider
              aria-label="Ambient Volume Slider"
              step={0.1}
              maxValue={1}
              minValue={0}
              defaultValue={currentVolume}
              size="sm"
              hideValue={true}
              className="p-2 h-[100px]"
              orientation="vertical"
              onChangeEnd={(e: any) => {
                sound.volume(e);
                setCurrentVolume(e);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>

  );
}