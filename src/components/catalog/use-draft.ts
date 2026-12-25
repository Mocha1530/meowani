import * as React from "react";
import { useDebouncedCallback } from "use-debounce";

const TYPING_PAUSE = 700;

export function useDraft(value: string, onCommit: (next: string) => void) {
  const [draft, setDraft] = React.useState(value);
  const [sent, setSent] = React.useState(value);
  const [seen, setSeen] = React.useState(value);

  const commit = useDebouncedCallback((next: string) => {
    setSent(next);
    onCommit(next);
  }, TYPING_PAUSE);

  if (value !== seen) {
    setSeen(value);
    if (value !== sent) {
      setSent(value);
      setDraft(value);
    }
  }

  return {
    inputProps: {
      value: draft,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        setDraft(event.target.value);
        commit(event.target.value);
      },
      onBlur: () => {
        commit.flush();
      },
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "Enter") commit.flush();
      },
    },
    reset: () => {
      commit.cancel();
      setSent("");
      setDraft("");
    }
  }
}