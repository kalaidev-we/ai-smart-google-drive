// frontend/src/team/TeamContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

const TeamContext = createContext();

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(null);

  // Try to restore from localStorage on load
  useEffect(() => {
    const stored = localStorage.getItem("currentTeam");
    if (!stored) return;

    (async () => {
      try {
        const ref = doc(db, "teams", stored);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setTeam({ id: snap.id, ...snap.data() });
        } else {
          localStorage.removeItem("currentTeam");
        }
      } catch (err) {
        console.error("Failed to restore team:", err);
      }
    })();
  }, []);

  const selectTeam = (teamObj) => {
    if (!teamObj) {
      setTeam(null);
      localStorage.removeItem("currentTeam");
      return;
    }
    setTeam(teamObj);
    localStorage.setItem("currentTeam", teamObj.id);
  };

  return (
    <TeamContext.Provider value={{ team, selectTeam }}>
      {children}
    </TeamContext.Provider>
  );
}

export function useTeam() {
  return useContext(TeamContext);
}

