export type MatchType = "regular" | "premium";
export type MatchFormat = "onslaught" | "steel hunter" | "attack/defence";
export type MatchDuration = "bo1" | "bo3" | "bo5";

export interface MatchOptionsState {
  matchType: MatchType;
  format: MatchFormat;
  duration: MatchDuration;
  selectedMaps: string[];
}

export type MatchOptionsAction = 
| { type: "SET_TYPE", payload: MatchType }
| { type: "SET_FORMAT", payload: MatchFormat }
| { type: "SET_DURATION", payload: MatchDuration }
| { type: "TOGGLE_MAP", payload: string };

export const MATCH_TYPES: { type: MatchType; label: string }[] = [
  { type: "regular", label: "Обычный" },
  { type: "premium", label: "Премиум" },
];

export const MATCH_FORMATS: { format: MatchFormat; label: string }[] = [
  { format: "onslaught", label: "Натиск" }
];

export const MATCH_DURATIONS: { duration: MatchDuration; label: string }[] = [
  { duration: "bo1", label: "Bo1" },
  { duration: "bo3", label: "Bo3" },
];

export const MAPS = [
  { id: "himmelsdorf", title: "Химмельсдорф", image: "/images/maps/blanks/himmelsdorf.webp" },
  { id: "ruinberg", title: "Руинберг", image: "/images/maps/blanks/ruinberg.webp" },
  { id: "ensk", title: "ЕНСК", image: "/images/maps/blanks/ensk.webp" },
  { id: "himmelsdorf1", title: "Химмельсдорф1", image: "/images/maps/blanks/himmelsdorf.webp" },
  { id: "ruinberg1", title: "Руинберг1", image: "/images/maps/blanks/ruinberg.webp" },
  { id: "ensk1", title: "ЕНСК1", image: "/images/maps/blanks/ensk.webp" },
  { id: "himmelsdorf2", title: "Химмельсдорф2", image: "/images/maps/blanks/himmelsdorf.webp" },
  { id: "ruinberg2", title: "Руинберг2", image: "/images/maps/blanks/ruinberg.webp" },
  { id: "ensk2", title: "ЕНСК2", image: "/images/maps/blanks/ensk.webp" },
];