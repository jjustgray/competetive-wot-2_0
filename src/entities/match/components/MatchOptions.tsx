"use client";

import { useState } from "react";
import MatchTypeSelector from "./MatchTypeSelector";
import MatchFormatSelector from "./MatchFormatSelector";
import MatchDurationSelector from "./MatchDurationSelector";
import MapsSelector from "./MapsSelector";

export default function MatchOptions() {
  const [activeTab, setActiveTab] = useState<"settings" | "maps">("settings");

  return (
    <div className="bg-black/40 border border-white/10 rounded-xl p-3 w-full max-w-md">
      {/* Заголовок-меню */}
      <div className="flex mb-3 border-b border-white/20">
        <button
          className={`flex-1 py-2 text-center font-semibold ${
            activeTab === "settings" ? "border-b-2 border-white text-white" : "text-white/50"
          }`}
          onClick={() => setActiveTab("settings")}
        >
          НАСТРОЙКИ
        </button>
        <button
          className={`flex-1 py-2 text-center font-semibold ${
            activeTab === "maps" ? "border-b-2 border-white text-white" : "text-white/50"
          }`}
          onClick={() => setActiveTab("maps")}
        >
          КАРТЫ
        </button>
      </div>

      {/* Контент в зависимости от выбранной вкладки */}
      {activeTab === "settings" && (
        <div className="flex flex-col gap-3">
          <MatchTypeSelector />
          <MatchFormatSelector />
          <MatchDurationSelector />
        </div>
      )}

      {activeTab === "maps" && (
        <div className="flex flex-col gap-3">
          <MapsSelector />
        </div>
      )}
    </div>
  );
}