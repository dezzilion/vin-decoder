import { useState } from 'react';

const STORAGE_KEY = 'vin-decoder-history';
const HISTORY_LIMIT = 3;

function readHistory(): string[] {
  try {
    const storedHistory = localStorage.getItem(STORAGE_KEY);

    if (!storedHistory) {
      return [];
    }

    const parsedHistory: unknown = JSON.parse(storedHistory);

    if (!Array.isArray(parsedHistory)) {
      return [];
    }

    return parsedHistory
      .filter((item): item is string => typeof item === 'string')
      .slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

export function useVinHistory() {
  const [history, setHistory] = useState<string[]>(readHistory);

  function addVin(vin: string) {
    setHistory((currentHistory) => {
      const updatedHistory = [
        vin,
        ...currentHistory.filter((item) => item !== vin),
      ].slice(0, HISTORY_LIMIT);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedHistory),
      );

      return updatedHistory;
    });
  }

  return {
    history,
    addVin,
  };
}