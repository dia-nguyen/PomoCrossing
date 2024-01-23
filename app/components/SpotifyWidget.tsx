import { type HTMLAttributes } from "react";

interface SpotifyProps extends HTMLAttributes<HTMLIFrameElement> {
  [key: string]: any;
  link: string;
  wide?: boolean;
  width?: number | string;
  height?: number | string;
  frameBorder?: number | string;
  allow?: string;
}

export default function SpotifyWidget({
  link,
  style = {},
  wide = false,
  width = wide ? 400 : 300,
  height = wide ? 80 : 380,
  allow = "encrypted-media ",
}: SpotifyProps) {
  const url = new URL(link);
  return (
    <iframe
      title="Spotify Web Player"
      src={`https://open.spotify.com/embed${url.pathname}`}
      width={width}
      height={height}
      // frameBorder={frameBorder}
      allow={allow}
      style={{
        borderRadius: 8,
        ...style,
      }}
    />
  );
}

// import Draggable from "react-draggable";

// export default function SpotifyWidget() {
//   return (
//       <iframe style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/1fvxdFJ4gMaLEsC4hsgzF9?utm_source=generator&theme=0" width="300" height="352" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
//   );
// }

// <iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/1fvxdFJ4gMaLEsC4hsgzF9?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>