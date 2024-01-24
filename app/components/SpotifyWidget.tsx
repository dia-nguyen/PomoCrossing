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
  classNames,
  allow = "encrypted-media ",
}: SpotifyProps) {
  const url = new URL(link);
  return (
    <iframe
      key="spotify"
      title="Spotify Web Player"
      src={`https://open.spotify.com/embed${url.pathname}`}
      width={width}
      height={height}
      className={classNames}
      allow={allow}
      style={{
        borderRadius: 8,
        ...style,
      }}
    />
  );
}