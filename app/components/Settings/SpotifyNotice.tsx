export default function SpotifyNotice() {
  return (
    <p className="text-xs text-center py-2 rounded text-default-600">
      To access full playlist <a className="text-primary" href="https://accounts.spotify.com/en/login" target="_blank">login to Spotify</a> then refresh
      <br />
      <span className="text-default-300">
        (Only available for premium users on Desktop)
      </span>
    </p>
  );
}