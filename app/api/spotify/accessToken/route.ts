import { NextResponse } from "next/server";
const SPOTIFY_AUTH_URL = process.env.SPOTIFY_AUTH_URL || "";
const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID || "";
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET || "";
const REFRESH_TOKEN = process.env.REFRESH_TOKEN || "";

/**
 * Fetch Access Token
 */
export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);

  try {
    const response = await fetch(
      SPOTIFY_AUTH_URL + "/token",
      {
        method: 'post',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(SPOTIFY_CLIENT_ID + ':' + SPOTIFY_CLIENT_SECRET).toString('base64')
        },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: REFRESH_TOKEN,
        }),
      },
    );

    const spotifyResponse = (await response.json());

    return NextResponse.json({
      spotifyResponse
    }, { status: 200 });
  } catch (error) {
    // handle error
    console.error("error", error);
  }
}
