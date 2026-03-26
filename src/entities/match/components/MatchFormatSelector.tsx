"use client";

import { MATCH_FORMATS } from "../model/types";
import { useMatchOptions } from "../model/MatchOptionsContext";

export default function MatchFormatSelector() {
  const { state, dispatch } = useMatchOptions();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-semibold text-lg">Режим</h3>

      <div className="grid grid-cols-2 gap-2">
        {MATCH_FORMATS.map((f) => (
          <button
            key={f.format}
            onClick={() => dispatch({ type: "SET_FORMAT", payload: f.format })}
            className={`
              px-3 py-2 rounded-md border text-sm
              ${
                state.format === f.format
                  ? "bg-orange-600 border-orange-400"
                  : "bg-black/40 border-white/10 hover:bg-white/10"
              }
            `}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}