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
        relative h-20 rounded-lg overflow-hidden border cursor-pointer
        ${
          active
            ? "border-orange-500 ring-1 ring-orange-400"
            : "border-white/10 hover:border-white/20"
        }
      `}
    >
      <img src={image} className="w-full h-full object-cover opacity-75" />
      <div className="absolute bottom-1 left-1 text-white text-sm font-semibold drop-shadow">
        {title}
      </div>
    </div>
  );
}