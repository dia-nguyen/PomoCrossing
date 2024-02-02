import { NextResponse } from "next/server";
const SPOTIFY_API_URL = "https://accounts.spotify.com";
const REDIRECT_URI = "https://pomo-crossing.vercel.app/token";
const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID || "";

export function GET(request: Request) {
  const scope = "streaming user-read-email user-read-private user-library-read user-library-modify user-read-playback-state user-modify-playback-state"

  const URL =
    SPOTIFY_API_URL + "/authorize?" +
    new URLSearchParams({
      response_type: "code",
      client_id: SPOTIFY_CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      scope: scope
    });

  const authorizationUrl = {
    url: URL
  };

  return NextResponse.json(authorizationUrl, {
    status: 200,
  });

}

