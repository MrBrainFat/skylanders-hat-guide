import { useEffect, useState } from "react";
import {
  ELEMENTAL_USAGE_MAX,
  ELEMENTAL_USAGE_STEP,
  formatElementalUsage,
  parseElementalUsage,
} from "@/lib/hatScoring";

type ElementalUsageControlProps = {
  id: string;
  gameId: string;
  value: number;
  minimum: number;
  onCommit: (value: number) => void;
  caption: string;
};

export function ElementalUsageControl({ id, gameId, value, minimum, onCommit, caption }: ElementalUsageControlProps) {
  const [draft, setDraft] = useState(value);
  const [textValue, setTextValue] = useState(formatElementalUsage(value));

  useEffect(() => {
    const normalized = Math.max(minimum, value);
    setDraft(normalized);
    setTextValue(formatElementalUsage(normalized));
  }, [value, minimum]);

  useEffect(() => {
    if (draft === value) return;
    const timer = window.setTimeout(() => onCommit(draft), 300);
    return () => window.clearTimeout(timer);
  }, [draft, value, onCommit]);

  const normalizeAndCommit = (rawValue: string) => {
    const parsedValue = Number(rawValue.replace(",", "."));
    const normalized = parseElementalUsage(parsedValue, gameId);
    if (normalized === undefined) {
      setTextValue(formatElementalUsage(draft));
      return;
    }
    setDraft(normalized);
    setTextValue(formatElementalUsage(normalized));
    onCommit(normalized);
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`${id}-number`}>Matching Elemental Zone usage</label>
        <span className="flex items-center gap-1">
          <input
            id={`${id}-number`}
            className="hat-score-number"
            type="number"
            min={minimum}
            max={ELEMENTAL_USAGE_MAX}
            step={ELEMENTAL_USAGE_STEP}
            inputMode="decimal"
            aria-label="Matching Elemental Zone usage percentage"
            value={textValue}
            onChange={(event) => {
              const rawValue = event.target.value;
              setTextValue(rawValue);
              const parsedValue = Number(rawValue.replace(",", "."));
              if (rawValue.trim() && Number.isFinite(parsedValue) && parsedValue >= minimum && parsedValue <= ELEMENTAL_USAGE_MAX) {
                const normalized = parseElementalUsage(parsedValue, gameId);
                if (normalized !== undefined) {
                  setDraft(normalized);
                  onCommit(normalized);
                }
              }
            }}
            onBlur={(event) => normalizeAndCommit(event.currentTarget.value)}
            onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }}
          />
          <span>%</span>
        </span>
      </div>
      <input
        id={`${id}-range`}
        className="hat-score-range"
        type="range"
        min={minimum}
        max={ELEMENTAL_USAGE_MAX}
        step={ELEMENTAL_USAGE_STEP}
        value={draft}
        onChange={(event) => {
          const nextValue = Number(event.target.value);
          setDraft(nextValue);
          setTextValue(formatElementalUsage(nextValue));
        }}
        aria-label="Matching Elemental Zone usage percentage"
      />
      <span className="text-xs opacity-80">{caption}</span>
    </div>
  );
}
