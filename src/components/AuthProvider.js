"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  applyProgressData,
  buildProgressPayload,
  subscribeToStorage,
} from "@/lib/storage";
import { getMe, loadProgress, logout, saveProgress } from "@/lib/auth";

const AuthContext = createContext({
  user: null,
  loading: true,
  refresh: async () => {},
  signOut: async () => {},
});

const TRACK_ID = "it-foundation";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const syncingRef = useRef(false);
  const debounceRef = useRef(null);

  const refresh = async () => {
    try {
      const me = await getMe();
      setUser(me);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await logout();
    } finally {
      setUser(null);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (!user?.id || syncingRef.current) return;
    let active = true;
    syncingRef.current = true;

    (async () => {
      try {
        const localData = buildProgressPayload();
        await saveProgress(TRACK_ID, localData);
        const remote = await loadProgress(TRACK_ID);
        if (!active) return;
        if (remote?.data) {
          applyProgressData(remote.data);
        }
      } catch (error) {
        // Keep local progress if sync fails.
      } finally {
        syncingRef.current = false;
      }
    })();

    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) return undefined;

    const unsubscribe = subscribeToStorage(() => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(async () => {
        try {
          const data = buildProgressPayload();
          await saveProgress(TRACK_ID, data);
        } catch (error) {
          // Ignore sync errors to keep UI responsive.
        }
      }, 1200);
    });

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      unsubscribe();
    };
  }, [user?.id]);

  return (
    <AuthContext.Provider value={{ user, loading, refresh, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
