import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { complete, completeDaily, emptyProgress, type Progress } from '@/engine/progress';
import { answered } from '@/engine/review';

const KEY = 'progress';
let current: Progress = emptyProgress;
let loading: Promise<void> | undefined;
const listeners = new Set<() => void>();

function set(progress: Progress) {
  current = progress;
  listeners.forEach((listener) => listener());
}

// Read on first use, not on import: the web export renders without storage.
function load() {
  loading ??= AsyncStorage.getItem(KEY).then((saved) => {
    if (saved) set(JSON.parse(saved));
  });
  return loading;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  load();
  return () => {
    listeners.delete(listener);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => current, () => emptyProgress);
}

export async function recordSection(id: string, correct: number, total: number) {
  await load();
  set(complete(current, id, correct, total, new Date()));
  await AsyncStorage.setItem(KEY, JSON.stringify(current));
}

export async function recordDaily() {
  await load();
  set(completeDaily(current, new Date()));
  await AsyncStorage.setItem(KEY, JSON.stringify(current));
}

export async function recordAnswer(prompt: string, correct: boolean) {
  await load();
  set(answered(current, prompt, correct, new Date()));
  await AsyncStorage.setItem(KEY, JSON.stringify(current));
}
