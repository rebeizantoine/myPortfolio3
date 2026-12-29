'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/** The page is a ready-made file, so the visitor's browser corrects the year when a new one starts. */
export function CurrentYear({ builtIn }: { builtIn: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => builtIn);
}
