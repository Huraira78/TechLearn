"use client";

import { useSyncExternalStore } from "react";
import { nextDropTime, splitDuration } from "@/lib/drop";
import styles from "./Countdown.module.scss";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to the next nightly drop. Renders placeholders on the server. */
export function Countdown() {
  const second = useSyncExternalStore(subscribe, getSecond, getServerSecond);
  const parts =
    second === null
      ? null
      : splitDuration(nextDropTime(new Date(second * 1000)).getTime() - second * 1000);

  const units = [
    { label: "hours", value: parts?.hours },
    { label: "min", value: parts?.minutes },
    { label: "sec", value: parts?.seconds },
  ];

  return (
    <div
      className={styles.countdown}
      role="timer"
      aria-live="off"
      aria-label="Time until tonight's drop"
    >
      {units.map((u) => (
        <div key={u.label} className={styles.unit}>
          <span className={styles.value}>{u.value === undefined ? "--" : pad(u.value)}</span>
          <span className={styles.label}>{u.label}</span>
        </div>
      ))}
    </div>
  );
}
