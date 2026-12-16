import type { ReactNode } from "react";
import styles from "./status.module.css";

type StatusState = "ok" | "warn" | "fail" | "run" | "idle";

const WORDS: Record<StatusState, string> = {
  ok: "OK",
  warn: "Warn",
  fail: "Fail",
  run: "Running",
  idle: "Idle",
};

type StatusProps = {
  state: StatusState;
  /** Overrides the state's word. Keep it short and in the state's meaning. */
  children?: ReactNode;
};

/**
 * A square pip and a mono uppercase word: the one way fleetrd shows state.
 * The word is required, so color is never the only signal.
 */
export function Status({ state, children }: StatusProps) {
  return (
    <span className={`${styles.status} ${styles[state]}`}>
      <span className={styles.pip} aria-hidden="true" />
      {children ?? WORDS[state]}
    </span>
  );
}
