export function saveToLocalStorage(value: any, key: string, handleSetter: ({ }) => void) {
  handleSetter(value);
  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalStorageItem(key: string) {
  const localStorageItem = localStorage.getItem(key);
  const parsedItem = localStorageItem ? JSON.parse(localStorageItem) : "";
  return parsedItem;
}