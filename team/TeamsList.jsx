// frontend/src/team/TeamsList.jsx
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../auth/AuthContext";
import { useTeam } from "./TeamContext";

export default function TeamsList() {
  const { user } = useAuth();
  const { team, selectTeam } = useTeam();
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "teams"), where("members", "array-contains", user.uid));
    const unsub = onSnapshot(q, (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
      setTeams(arr);

      // auto-select first team if nothing selected
      if (!team && arr.length) selectTeam(arr[0]);
    });

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]); // keep deps minimal

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Your Teams</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {teams.map((t) => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            <button
              onClick={() => selectTeam(t)}
              style={{
                padding: "6px 10px",
                background: team?.id === t.id ? "#3b82f6" : "#eee",
                color: team?.id === t.id ? "#fff" : "#000",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              {t.name}
            </button>
          </li>
        ))}
        {teams.length === 0 && <li>No teams yet. Create one!</li>}
      </ul>
    </div>
  );
}

