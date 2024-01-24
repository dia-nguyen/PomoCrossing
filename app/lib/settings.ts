/**
 * Set settings in local storage and set state
 */
export function saveToLocalStorage(newValue: any, currentValue: any, key: string, subKey: string, handleSetter: ({ }) => void) {
  if (typeof window !== 'undefined') {
    try {
      const newSettings = {
        ...currentValue,
        [subKey]: newValue
      };

      handleSetter(newSettings);
      window.localStorage.setItem(key, JSON.stringify(newSettings));
    } catch {
      console.error(`error setting local storage for key ${key}`);
      return null;
    }
  }
}

/**
 * Get settings from local storage
 */
export function getLocalStorageItem(key: string) {
  if (typeof window !== 'undefined') {
    try {
      const localStorageItem = window.localStorage.getItem(key);
      return localStorageItem ? JSON.parse(localStorageItem) : null;

    } catch (error) {
      console.error(`error reading local storage for key ${key}`);
      return null;
    }
  }
}
