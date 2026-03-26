"use client";

import { MATCH_DURATIONS } from "../model/types";
import { useMatchOptions } from "../model/MatchOptionsContext";

export default function MatchDurationSelector() {
  const { state, dispatch } = useMatchOptions();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-semibold text-lg">Формат серии (Bo)</h3>

      <div className="flex gap-2">
        {MATCH_DURATIONS.map((d) => (
          <button
            key={d.duration}
            onClick={() => dispatch({ type: "SET_DURATION", payload: d.duration })}
            className={`
              px-3 py-2 rounded-md border text-sm
              ${
                state.duration === d.duration
                  ? "bg-orange-600 border-orange-400"
                  : "bg-black/40 border-white/10 hover:bg-white/10"
              }
            `}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}