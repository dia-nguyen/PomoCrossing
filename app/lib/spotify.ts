import useSWR from "swr";
import { fetcher, parseSpotifyID } from "./helpers";
import { Playlist } from "./types";
import { useEffect, useState } from "react";
import { fallbackPlaylists } from "./data";
const API_URL = "https://pomo-crossing.vercel.app/api/spotify";

export function useFetchPlaylists() {
  const resource = "v1/me/playlists";
  const spotifyUrl = `${API_URL}?resource=${resource}`;
  const { data, error } = useSWR(spotifyUrl, fetcher);

  let playlists = [];

  if (data && !data.error) {
    playlists = data.items
      // populate list with playlist descriptions tagged with "(PC)"
      .filter(({ description }: { description: string; }) => description.includes("(PC)"))
      .map(({ id, name, description, images }: Playlist) => ({
        id,
        name,
        description,
        image: images[0]?.url,
      }));
  }

  return {
    playlists: playlists as Playlist[],
    isLoading: !error && !data,
    error: error,
  };
}

export function useFetchPlaylist(url: string) {
  const resource = "v1/playlists";
  const id = parseSpotifyID(url);
  const spotifyUrl = `${API_URL}?resource=${resource}/${id}`;
  const { data, error } = useSWR(spotifyUrl, fetcher);

  let playlist = {};

  if (data && !data.error) {
    playlist = {
      id: data.id,
      name: data.name,
      description: data.description,
      image: data.images[0]?.url,
    };
  }

  return {
    playlist: playlist as Playlist,
    isLoading: !error && !data,
    error: error,
  };
}

export function usePopulatePlaylists(custom: string) {
  const { playlists } = useFetchPlaylists();
  const { playlist } = useFetchPlaylist(custom);
  const [fullPlaylist, setFullPlaylist] = useState<any[]>([]);

  useEffect(() => {
    // Determine the new fullPlaylist value conditionally
    const newFullPlaylist = Object.keys(playlist).length > 0 ? [...playlists, playlist] : playlists;

    // Only update state if there's an actual change to reduce unnecessary re-renders
    if (JSON.stringify(fullPlaylist) !== JSON.stringify(newFullPlaylist)) {
      setFullPlaylist(newFullPlaylist);
    }
  }, [playlists, playlist, fullPlaylist]); // Notice fullPlaylist is also a dependency now

  return fullPlaylist;
}