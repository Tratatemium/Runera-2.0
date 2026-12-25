"use client";

import type { AuthContextValue, UserState } from "@runera/shared";

import mergeWith from "lodash/mergeWith";

import {
  createContext,
  ReactNode,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { AppError } from "@/errors/errors";

// lodash merges arrays by index, which would keep items the user has removed
function replaceArrays(_current: unknown, update: unknown) {
  return Array.isArray(update) ? update : undefined;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserState | null>(null);

  const loginUser = useCallback((user: UserState) => setUser(user), []);
  const logoutUser = useCallback(() => setUser(null), []);
  const updateUser = useCallback((updates: Partial<UserState>) => {
    setUser((prev) =>
      prev ? mergeWith({}, prev, updates, replaceArrays) : prev,
    );
  }, []);

  useEffect(() => {
    const handler = () => {
      window.alert("Session expired. Please login again.");
      logoutUser();
    };
    window.addEventListener("unauthorized", handler);
    return () => window.removeEventListener("unauthorized", handler);
  }, [logoutUser]);

  const value = useMemo(
    () => ({ user, loginUser, logoutUser, updateUser }),
    [user, loginUser, logoutUser, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new AppError("useAuthContext must be used inside AuthProvider");
  }

  return context;
}

export { AuthProvider, useAuthContext };
