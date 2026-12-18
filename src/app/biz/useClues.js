"use client";

import { useMemo, useSyncExternalStore } from "react";

// Unlocked clues, saved on this device
const KEY = "omj-mom-and-me-reveal-v1";
const listeners = new Set();
let memory = ""; // fallback when storage is blocked

const read = () => {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function saveClues(ids) {
  memory = JSON.stringify({ clues: ids });
  try { localStorage.setItem(KEY, memory); } catch {}
  listeners.forEach((fn) => fn());
}

export function useClues() {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => {
    try {
      const { clues } = JSON.parse(raw);
      return Array.isArray(clues) ? clues : [];
    } catch {
      return [];
    }
  }, [raw]);
}
