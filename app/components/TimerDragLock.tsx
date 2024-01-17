import { Switch } from "@nextui-org/react";
import { useContext } from "react";
import { settingsContext } from "./SettingsContext";

export default function TimerDragLock() {
  const { isTimerLocked, setIsTimerLocked } = useContext(settingsContext);
  return (
    <Switch
      aria-label="Lock Timer"
      isSelected={isTimerLocked}
      onValueChange={()=>setIsTimerLocked((prev:boolean)=>!prev)}
    >Lock Timer</Switch>
  )
}