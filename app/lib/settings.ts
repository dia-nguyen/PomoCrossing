export function saveToLocalStorage(value: any, key: string, handleSetter: ({ }) => void) {
  if (typeof window !== 'undefined') {
    handleSetter(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getLocalStorageItem(key: string) {
  if (typeof window !== 'undefined') {
    const localStorageItem = window.localStorage.getItem(key);
    const parsedItem = localStorageItem ? JSON.parse(localStorageItem) : "";
    return parsedItem;
  }
}