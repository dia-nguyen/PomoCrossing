import useSound from "use-sound";
import { useContext, useEffect, useState } from "react";
import { Button, Select, SelectItem, Slider } from "@nextui-org/react";
import { AMBIENT_SOUNDS_DATA as ambientSounds } from "../lib/data";
import { saveToLocalStorage } from "../lib/settings";

import { settingsContext } from "./SettingsContext";
import Draggable from "react-draggable";
const AMBIENT_URL = "https://pomocrossing.s3.us-west-1.amazonaws.com/ambient";

export default function AmbientSounds() {
  const { currentSound,setCurrentSound } = useContext(settingsContext);
  const [value, setValue] = useState<any>(new Set([currentSound.id]));

  const [playSound, { pause, sound, duration, stop }] = useSound(`${AMBIENT_URL}/${currentSound.id}.mp3`);

  useEffect(() => {
    if (value.currentKey) {
      const selectedSound = ambientSounds.find(sound => sound.id === value.currentKey);
      if (selectedSound) {
        stop();
        saveToLocalStorage(selectedSound, "currentSound", setCurrentSound);
      }
    }
  }, [value, setCurrentSound]);


  return (
    <Draggable cancel="#no-drag">
      <div className="w-[300px] h-fit p-5 text-white">
        <div id="no-drag" className="grid gap-3">
          <Select
            label="Ambient Sound"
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
              sound.volume(e);
            }}
          >

          </Slider>
          <Button onClick={() => playSound()}> {currentSound.label}</Button>
          <Button onClick={() => stop()}> Stop</Button>
        </div>
      </div>
    </Draggable>
  );
}