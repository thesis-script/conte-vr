import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

<<<<<<< HEAD
const STORAGE_KEY = "contevr_session";
=======
const STORAGE_KEY = "méta fle_session";
>>>>>>> ca7a431 (Initial commit)

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [progress, setProgress] = useState(() => {
    try {
<<<<<<< HEAD
      const raw = localStorage.getItem("contevr_progress");
=======
      const raw = localStorage.getItem("méta fle_progress");
>>>>>>> ca7a431 (Initial commit)
      return raw ? JSON.parse(raw) : { lastScore: null, storiesDone: 0, sceneIndex: 0 };
    } catch {
      return { lastScore: null, storiesDone: 0, sceneIndex: 0 };
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  useEffect(() => {
<<<<<<< HEAD
    localStorage.setItem("contevr_progress", JSON.stringify(progress));
=======
    localStorage.setItem("méta fle_progress", JSON.stringify(progress));
>>>>>>> ca7a431 (Initial commit)
  }, [progress]);

  function login(name, role) {
    setUser({ name, role });
  }

  function logout() {
    setUser(null);
  }

  function recordQuizResult(score) {
    setProgress((p) => ({
      ...p,
      lastScore: score,
      storiesDone: p.storiesDone + 1,
    }));
  }

  return (
    <AppContext.Provider value={{ user, login, logout, progress, recordQuizResult }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
