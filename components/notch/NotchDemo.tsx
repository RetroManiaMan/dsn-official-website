"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { demoRecords } from "@/config/content";
import styles from "./NotchDemo.module.css";

/** Notch states, in the order a click cycles through them. */
const STATES = ["idle", "media", "peek"] as const;
type NotchState = (typeof STATES)[number];

const STATE_LABELS: Record<NotchState, string> = {
  idle: "idle",
  media: "compact player",
  peek: "expanded player",
};

/** Same format the prototype used: 24-hour, two digits. Runs on the client only. */
function formatClock(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

export default function NotchDemo() {
  const [state, setState] = useState<NotchState>("idle");
  const [selected, setSelected] = useState(0);
  // Placeholder keeps server and client markup identical; the real time is set after mount.
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () => setTime(formatClock(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const record = demoRecords[selected];

  const cycle = () => setState((current) => STATES[(STATES.indexOf(current) + 1) % STATES.length]);

  // Picking a record wakes an idle notch into its media state, like the prototype.
  const pick = (index: number) => {
    setSelected(index);
    setState((current) => (current === "idle" ? "media" : current));
  };

  const accent = { "--a": record.accent, "--g": record.art } as CSSProperties;

  return (
    <div className={styles.demo} role="group" aria-label="Interactive demo of the DSN notch">
      <button
        type="button"
        className={styles.notch}
        data-s={state}
        style={accent}
        onClick={cycle}
        aria-label={`Demo notch, ${STATE_LABELS[state]} view. Click to change its state.`}
      >
        <span className={styles.idle}>
          <span className={styles.pulse} aria-hidden="true" />
          <span>{time}</span>
        </span>

        <span className={styles.media}>
          <span className={styles.art} aria-hidden="true" />
          <span className={styles.t}>{record.name}</span>
          <span className={styles.bars} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </span>

        <span className={styles.peek}>
          <span className={styles.art} aria-hidden="true" />
          <span className={styles.t}>
            <span>{record.name}</span>
            <small>{record.artist}</small>
          </span>
          <span className={styles.ctl} aria-hidden="true">
            <span className={styles.ctlBtn} />
            <span className={`${styles.ctlBtn} ${styles.play}`} />
            <span className={styles.ctlBtn} />
          </span>
        </span>
      </button>

      <div className={styles.ph} aria-hidden="true" />
      <div className={styles.ph} aria-hidden="true" />
      <div className={styles.ph} aria-hidden="true" />

      <div className={styles.hint}>Click the notch. Then pick a record.</div>

      <div className={styles.sw} role="group" aria-label="Pick a record">
        <span className={styles.label}>Now playing:</span>
        {demoRecords.map((r, index) => (
          <button
            key={r.name}
            type="button"
            className={styles.swatch}
            style={{ "--g": r.art } as CSSProperties}
            aria-label={`${r.name} by ${r.artist}`}
            aria-pressed={index === selected}
            onClick={() => pick(index)}
          />
        ))}
      </div>

      <span className="sr-only" aria-live="polite">
        Now playing: {record.name} by {record.artist}
      </span>
    </div>
  );
}
