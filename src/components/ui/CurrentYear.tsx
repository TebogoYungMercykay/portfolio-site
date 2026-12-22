"use client";

import { useSyncExternalStore } from "react";

const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};

/**
 * The year on the visitor's clock. The page is prerendered with the build
 * year; the browser swaps in its own after hydration, so a page built in
 * December still shows the new year in January without a rebuild.
 */
export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}
