"use client";

import { createContext, useContext, useReducer } from "react";
import {
  MatchOptionsState,
  MatchOptionsAction,
  MAPS,
} from "./types";

const initialState: MatchOptionsState = {
  matchType: "regular",
  format: "onslaught",
  duration: "bo1",
  selectedMaps: MAPS.map(map => map.id),
};

function reducer(state: MatchOptionsState, action: MatchOptionsAction): MatchOptionsState {
  switch (action.type) {
    case "SET_TYPE":
      return { ...state, matchType: action.payload };

    case "SET_FORMAT":
      return { ...state, format: action.payload };

    case "SET_DURATION":
      return { ...state, duration: action.payload };

    case "TOGGLE_MAP": {
      const maps = [...state.selectedMaps];

      const index = maps.indexOf(action.payload);
      if (index !== -1) {
        maps.splice(index, 1);
      } else {
        maps.push(action.payload);
      }

      return { ...state, selectedMaps: maps };
    }

    default:
      return state;
  }
}

const MatchOptionsContext = createContext<{
  state: MatchOptionsState;
  dispatch: React.Dispatch<MatchOptionsAction>;
}>({
  state: initialState,
  dispatch: () => {},
});

export function MatchOptionsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <MatchOptionsContext.Provider value={{ state, dispatch }}>
      {children}
    </MatchOptionsContext.Provider>
  );
}

export const useMatchOptions = () => useContext(MatchOptionsContext);