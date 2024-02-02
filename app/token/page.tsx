"use client";
import { redirect, useSearchParams } from "next/navigation";
const API_URL = "https://pomo-crossing.vercel.app/api/spotify";
import useSWR from "swr";
import { fetcher } from "../lib/helpers";


/**
 * Callback uri for Spotify Web API
 *
 * Grabs code from querystring and sends a request to spotify api to create a refresh token
 * refresh token saved to localstorage
 *
 * TODO: move logic for getting refresh token into a custom hook
 */
export default function Token() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const { token, isLoading } = useFetchRefreshToken(code);

  return (

    <div>your refresh token: {token}
    </div>
  );
}


/**
 * Get Token and add to local storage
 */
export function useFetchRefreshToken(query: string) {
  const { data, error } = useSWR(`${API_URL}/token?code=${query}`, async () => {
    const response = await fetch(`${API_URL}/token?code=${query}`, {
      method: "post"
    });
    const refreshTokenResponse = await response.json();
    const refreshToken = refreshTokenResponse.spotifyResponse.refresh_token;

    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }

    return refreshToken;
  });

  return {
    token: data,
    isLoading: !error && !data,
    error: error,
  };
}

