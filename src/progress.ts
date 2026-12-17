import { useCallback, useState } from "react";
export function readSetting(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function usePreference(key: string) {
  const [value, setValue] = useState(() => readSetting(key));
  const [failed, setFailed] = useState(false);
  const update = useCallback(
    (next: string) => {
      setValue(next);
      try {
        localStorage.setItem(key, next);
      } catch {
        setFailed(true);
      }
    },
    [key],
  );
  return { value, update, failed };
}
