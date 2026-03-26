"use client";

import { useMatchOptions } from "../model/MatchOptionsContext";
import { MATCH_TYPES } from "../model/types";

export default function MatchTypeSelector() {
  const { state, dispatch } = useMatchOptions();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-semibold text-lg">Тип матча</h3>

      <div className="flex gap-2">
        {MATCH_TYPES.map((t) => (
          <button
            key={t.type}
            onClick={() => dispatch({ type: "SET_TYPE", payload: t.type })}
            className={`
              px-3 py-2 rounded-md border text-sm
              ${
                state.matchType === t.type
                  ? "bg-orange-600 border-orange-400"
                  : "bg-black/40 border-white/10 hover:bg-white/10"
              }
            `}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}