
/**
 * Format time in ms into readable format (minutes or seconds)
*  @param {number} ms - Time in milliseconds.
 * @returns {Object} - Formatted time as an object with 'min' and 'sec' properties.
 */


export function formatTime(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const formattedMinutes = (minutes < 10 ? "0" : "") + minutes.toString();
  const formattedSeconds = (seconds < 10 ? "0" : "") + seconds.toString();

  return {
    min: formattedMinutes as string,
    sec: formattedSeconds as string
  };
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatTimerLabel(label: string) {
  return label
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Insert space before capital letters
    .replace(/^./, (str: string) => str.toUpperCase()); // Capitalize the first letter
}

/** Fetcher helper for useSWR */
export async function fetcher(url: string) {
  const response = await fetch(url);

  // Check for successful HTTP status codes (e.g., 200)
  if (!response.ok) {

    if(response.status === 401) {
      throw new Error("Unauthorized action. API key may be invalid.");

    } else {
      throw new Error(`${response.statusText}`);
    }
  }

  try {
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to parse JSON response');
  }
}

export function parseSpotifyID(url:string) {
  const regex = /https:\/\/open\.spotify\.com\/(playlist|album)\/([a-zA-Z0-9]+)(?:\?si=[a-zA-Z0-9]+)?/;
  const match = url.match(regex);
  return match ? match[2] : null; // match[2] is the group that captures the ID
}

export function isValidSpotifyURL(url:string) {
  const regex = /^https:\/\/open\.spotify\.com\/(playlist|album)\/[a-zA-Z0-9]+(?:\?si=[a-zA-Z0-9]+)?$/;
  return regex.test(url);
}
