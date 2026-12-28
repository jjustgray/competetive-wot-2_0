"use client";

import { useMatchOptions } from "../model/MatchOptionsContext";

type Props = {
  id: string;
  title: string;
  image: string;
};

export default function MapCard({ id, title, image }: Props) {
  const { state, dispatch } = useMatchOptions();
  const active = state.selectedMaps.includes(id);

  return (
    <div
      onClick={() => dispatch({ type: "TOGGLE_MAP", payload: id })}
      className={`
        flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition
        ${
          active
            ? "border-orange-500 bg-white/5 shadow-md"
            : "border-white/10 hover:border-white/20"
        }
      `}
    >
      <div className="flex-shrink-0 w-24 h-20 overflow-hidden rounded-lg bg-slate-900">
        <img src={image} className="w-full h-full object-cover" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white line-clamp-2">{title}</p>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          dispatch({ type: "TOGGLE_MAP", payload: id });
        }}
        className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        {active ? "Убрать" : "Добавить"}
      </button>
    </div>
  );
}