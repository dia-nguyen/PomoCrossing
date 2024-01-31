import { faCloudRain, faFire, faTree, faWater, faWind } from "@fortawesome/free-solid-svg-icons";
import { DataProps, TimerSize } from "./types";

export const videos: DataProps[] = [
  { label: "Coffee Buddy", value: "coffee-buddy", id: "QKxV9vj5Cq8" },
  { label: "Library", value: "library", id: "OtWiTtw4d1Q" },
  { label: "Bakery", value: "bakery", id: "Dyz8QHwfluk" },
  { label: "Cafe", value: "cafe", id: "CBG0Px9oaWY" },
  { label: "Winter", value: "winter", id: "H1RidVTd2q4" },
  { label: "Farming", value: "farming", id: "Y6uJH3ubEuY" },
  { label: "Cozy Cabin", value: "cozy-cabin", id: "e15lUmCzvBc" },
  { label: "Rainy Day", value: "rainy-day", id: "sqY_6uSPvPc" },
];



export const timerSizes: TimerSize[] = [
  { label: "Extra Large", value: "xlarge" },
  { label: "Large", value: "large" },
  { label: "Default", value: "default" },
  { label: "Medium", value: "medium" },
  { label: "Small", value: "small" }
];

export const playlists: DataProps[] = [
  { label: "New Horizons", value: "new-horizons", id: "4V4srZRQkxBs6iUg4llNBI?si=a609196564884645" },
  { label: "Coffee Shop", value: "ac-coffee-shop", id: "1fvxdFJ4gMaLEsC4hsgzF9?si=9e76e410a546420d" },
  { label: "Study Time", value: "ac-study-time", id: "1KChw2emot79vRiD0zwaVD?si=4042153e7bea48c8" },
  { label: "Lofi", value: "ac-lofi", id: "6RVYRIHf8lNXkZ84VYXUXa?si=cf430d392dfa4afd" },
];

export const defaultTimer = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
};

export const ambientSounds = [
  { label: "Forest", id: "forest", icon: faTree },
  { label: "Soft Rain", id: "soft-rain", icon: faCloudRain },
  { label: "Fireplace", id: "fireplace", icon: faFire },
  { label: "Gentle Wind", id: "gentle-wind", icon: faWind },
  { label: "River", id: "river", icon: faWater },
];

export const getDefaultSettings = () => {
  return {
    timer: {
      timerLength: defaultTimer,
      timerSize: timerSizes[2],
      isExpanded: true,
    },
    video: {
      videoBackground: videos[0],
    },
    musicPlayer: {
      spotifyPlaylist: playlists[0],
      isExpanded: true,
      isHidden: false,
    },
    ambience: {
      currentSound: ambientSounds[0],
      isHidden: false,
    }
  };
}

