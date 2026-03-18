import { createContext, useContext, useReducer, ReactNode } from "react";

interface AppState {
  notification: { message: string; type: "success" | "error" } | null;
}

type AppAction =
  | { type: "SET_NOTIFICATION"; payload: { message: string; type: "success" | "error" } }
  | { type: "CLEAR_NOTIFICATION" };

const initialState: AppState = { notification: null };

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_NOTIFICATION":
      return { ...state, notification: action.payload };
    case "CLEAR_NOTIFICATION":
      return { ...state, notification: null };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
      {state.notification && (
        <div
          className={`fixed bottom-4 right-4 z-50 px-4 py-3 rounded shadow-lg text-sm font-medium
            ${state.notification.type === "success"
              ? "bg-green-100 text-green-800 border border-green-300"
              : "bg-red-100 text-red-800 border border-red-300"}`}
        >
          {state.notification.message}
          <button
            onClick={() => dispatch({ type: "CLEAR_NOTIFICATION" })}
            className="ml-3 font-bold opacity-60 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}