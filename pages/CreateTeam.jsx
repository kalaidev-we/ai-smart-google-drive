// frontend/src/pages/CreateTeam.jsx
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../auth/AuthContext";
import { useTeam } from "../team/TeamContext";

export default function CreateTeam() {
  const [teamName, setTeamName] = useState("");
  const { user } = useAuth();
  const { selectTeam } = useTeam();

  const createTeam = async () => {
    if (!teamName) {
      alert("Enter a team name");
      return;
    }

    try {
      const ref = await addDoc(collection(db, "teams"), {
        name: teamName,
        ownerId: user.uid,
        members: [user.uid],
        roles: { [user.uid]: "owner" },
        createdAt: serverTimestamp(),
      });

      // Immediately select the created team in the UI
      selectTeam({
        id: ref.id,
        name: teamName,
        ownerId: user.uid,
        members: [user.uid],
        roles: { [user.uid]: "owner" },
      });

      alert("Team created and selected!");
      setTeamName("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Create Team</h3>

      <input
        placeholder="Team name"
        value={teamName}
        onChange={(e) => setTeamName(e.target.value)}
      />
      <br />
      <br />

      <button onClick={createTeam}>Create</button>
    </div>
  );
}
