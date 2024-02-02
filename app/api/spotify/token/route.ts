import { NextResponse } from "next/server";
const SPOTIFY_API_URL = "https://accounts.spotify.com/api";
const REDIRECT_URI = "https://pomo-crossing.vercel.app/token";
const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID || "";
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET || "";

/**
 * Fetch Refresh Token
 */
export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code") || "";

  // !code, bail on the operation

  try {
    const response = await fetch(
      SPOTIFY_API_URL + "/token",
      {
        method: 'post',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(SPOTIFY_CLIENT_ID + ':' + SPOTIFY_CLIENT_SECRET).toString('base64')
        },
        body: new URLSearchParams({
          grant_type: "authorization_code",
          code: code,
          redirect_uri: REDIRECT_URI
        }),
      },
    );

    const spotifyResponse = (await response.json());

    return NextResponse.json({
      spotifyResponse
    }, { status: 200 });
  } catch (error) {
    // handle error
  }
}


// app.get('/callback', function(req, res) {

//   var code = req.query.code || null;
//   var state = req.query.state || null;

//   if (state === null) {
//     res.redirect('/#' +
//       querystring.stringify({
//         error: 'state_mismatch'
//       }));
//   } else {
//     var authOptions = {
//       url: 'https://accounts.spotify.com/api/token',
//       form: {
//         code: code,
//         redirect_uri: redirect_uri,
//         grant_type: 'authorization_code'
//       },
//       headers: {
//         'content-type': 'application/x-www-form-urlencoded',
//         'Authorization': 'Basic ' + (new Buffer.from(client_id + ':' + client_secret).toString('base64'))
//       },
//       json: true
//     };
//   }
// });