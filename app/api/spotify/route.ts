import { NextResponse } from "next/server";
const SPOTIFY_API_URL = process.env.SPOTIFY_API_URL || "";
const SPOTIFY_AUTH_URL = process.env.SPOTIFY_AUTH_URL || "";
const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID || "";
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET || "";
const REFRESH_TOKEN = process.env.REFRESH_TOKEN || "";

/**
 * Request data from spotify
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const resource = searchParams.get("resource") || "";
  const accessToken = await getAccessToken();

  // !code, bail on the operation
  try {
    const response = await fetch(
      `${SPOTIFY_API_URL}/${resource}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        },
      },
    );

    if (response.status !== 200) {
      console.error(response.statusText);
    }

    const spotifyResponse = (await response.json());

    return NextResponse.json(
      spotifyResponse
      , { status: 200 });
  } catch (error) {
    // handle error

    return NextResponse.json({
      error
    }, { status: 500 });
  }
}


async function getAccessToken() {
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

    return spotifyResponse.access_token
  } catch (error) {
    console.error("error", error)
    // handle error
  }
}