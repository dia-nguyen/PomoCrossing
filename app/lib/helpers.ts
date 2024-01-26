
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