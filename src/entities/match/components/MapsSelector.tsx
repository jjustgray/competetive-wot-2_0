// MapsSelector.tsx
"use client";

import { MAPS } from "../model/types";
import MapCard from "./MapCard";

export default function MapsSelector() {
  return (
    <div className="flex flex-col gap-2 h-full">
      <h3 className="font-semibold text-lg">Карты</h3>

      <div className="flex flex-col gap-2 overflow-y-auto">
        {MAPS.map((m) => (
          <MapCard key={m.id} {...m} />
        ))}
      </div>
    </div>
  );
}