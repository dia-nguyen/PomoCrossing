import { Button, Select, SelectItem, Slider } from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { settingsContext } from "./SettingsContext";
import { AMBIENT_SOUNDS_DATA as ambientSounds } from "../lib/data";
import { saveToLocalStorage } from "../lib/settings";
import useSound from "use-sound";


const AMBIENT_URL = "https://pomocrossing.s3.us-west-1.amazonaws.com/ambient";

export default function AmbientSoundSettings() {
  const { currentSound, setCurrentSound } = useContext(settingsContext);
  const [value, setValue] = useState<any>(new Set([currentSound.id]));
  const [playSound, { pause, sound, duration, stop }] = useSound(`${AMBIENT_URL}/${currentSound.id}.mp3`);

  useEffect(() => {
    if (value.currentKey) {
      const selectedSound = ambientSounds.find(sound => sound.id === value.currentKey);
      if (selectedSound) {
        saveToLocalStorage(selectedSound, "currentSound", setCurrentSound);
      }
    }
  }, [value, setCurrentSound]);

  return (
    <>
      <Select
        label="Timer Size"
        className="w-full"
        placeholder={currentSound.label}
        selectedKeys={value}
        onSelectionChange={setValue}
      >
        {ambientSounds.map((sound) => (
          <SelectItem key={sound.id} value={sound.id}>
            {sound.label}
          </SelectItem>
        ))}
      </Select>
      <Slider
        label="Volume Slider"
        step={0.1}
        maxValue={1}
        minValue={0}
        defaultValue={0.5}
        className="w-full"
        onChange={(e) => {
          console.log('e',e);
          sound.volume(e)
        }}
      >

      </Slider>

      <Button onClick={() => playSound()}> Birds</Button>
      <Button onClick={() => stop()}> Pause</Button>
    </>
  );
}