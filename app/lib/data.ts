import {
  faCloudRain,
  faFire,
  faTree,
  faWater,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import { SpotifyPlaylistProps, TimerSize, VideoProps } from "./types";

export const videos: VideoProps[] = [
  { label: "Coffee Buddy", value: "coffee-buddy", id: "QKxV9vj5Cq8" },
  { label: "Library", value: "library", id: "OtWiTtw4d1Q" },
  { label: "Bakery", value: "bakery", id: "Dyz8QHwfluk" },
  { label: "Farming", value: "farming", id: "Y6uJH3ubEuY" },
  { label: "Cozy Cabin", value: "cozy-cabin", id: "e15lUmCzvBc" },
  { label: "Rainy Day", value: "rainy-day", id: "sqY_6uSPvPc" },
  { label: "Study Cat", value: "study-cat", id: "GrG2-oX5z24" },
  // { label: "Cafe", value: "cafe", id: "CBG0Px9oaWY" },
  // { label: "Winter", value: "winter", id: "H1RidVTd2q4" },
];

export const timerSizes: TimerSize[] = [
  { label: "Extra Large", value: "xlarge" },
  { label: "Large", value: "large" },
  { label: "Medium", value: "medium" },
  { label: "Small", value: "small" },
];

export const fallbackPlaylists: SpotifyPlaylistProps[] = [
  { name: "New Horizons", id: "4V4srZRQkxBs6iUg4llNBI" },
  { name: "Coffee Shop", id: "1fvxdFJ4gMaLEsC4hsgzF9" },
  { name: "Study Time", id: "1KChw2emot79vRiD0zwaVD" },
  { name: "Lofi", id: "6RVYRIHf8lNXkZ84VYXUXa" },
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
  { label: "Ocean", id: "ocean", icon: faWater },
];

export const getDefaultSettings = () => {
  let isMobile = false;

  if (typeof window !== "undefined") {
    if (window.innerWidth <= 724) {
      isMobile = true;
    }
  }
  return {
    timer: {
      timerLength: defaultTimer,
      timerSize: timerSizes[2],
      isExpanded: true,
      isAlertSoundEnabled: true,
      isAlertShowing: true,
    },
    video: {
      videoBackground: videos[0],
      customVideoBackground: {} as VideoProps,
    },
    musicPlayer: {
      spotifyPlaylist: {
        id: "3cqUfMk0ial1ByykrwMBSA",
        name: "Cozy Café",
      },
      customSpotifyPlaylist: "",
      isExpanded: true,
      isHidden: isMobile,
    },
    ambience: {
      currentSound: ambientSounds[0],
      isHidden: isMobile,
    },
  };
};
