import { useEffect, useState } from "react";
import { Info } from "lucide-react";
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
  const maximumStep = Math.ceil((ELEMENTAL_USAGE_MAX - minimum) / ELEMENTAL_USAGE_STEP - 1e-9);
  const sliderStep = Math.min(maximumStep, Math.round((draft - minimum) / ELEMENTAL_USAGE_STEP));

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
        <label htmlFor={`${id}-number`} className="inline-flex items-center gap-1.5">
          % of hits in correct Elemental Zone
          <span role="img" tabIndex={0} className="inline-flex" title="Estimate what percentage of your attacks land while you are in a matching Elemental Zone. Elemental Power only adds damage to hits made in that zone." aria-label="About percentage of hits in the correct Elemental Zone">
            <Info aria-hidden="true" className="h-4 w-4 cursor-help opacity-80" />
          </span>
        </label>
        <span className="flex items-center gap-1">
          <input
            id={`${id}-number`}
            className="hat-score-number"
            type="number"
            min={minimum}
            max={ELEMENTAL_USAGE_MAX}
            step="0.1"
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
        min={0}
        max={maximumStep}
        step={ELEMENTAL_USAGE_STEP}
        value={sliderStep}
        onChange={(event) => {
          const stepIndex = Number(event.target.value);
          const nextValue = stepIndex === maximumStep
            ? ELEMENTAL_USAGE_MAX
            : minimum + stepIndex * ELEMENTAL_USAGE_STEP;
          setDraft(nextValue);
          setTextValue(formatElementalUsage(nextValue));
        }}
        aria-label="Matching Elemental Zone usage percentage"
      />
      <span className="text-xs opacity-80">{caption}</span>
    </div>
  );
}
