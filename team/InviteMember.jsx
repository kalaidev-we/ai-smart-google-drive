import { useState } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../auth/AuthContext";
import { useTeam } from "./TeamContext";

export default function InviteMember() {
  const [email, setEmail] = useState("");
  const { user } = useAuth();
  const { team } = useTeam();

  const sendInvite = async () => {
    if (!email) {
      alert("Enter an email");
      return;
    }

    if (!team) {
      alert("Select a team first");
      return;
    }

    try {
      // Find user by email
      const q = query(
        collection(db, "users"),
        where("email", "==", email)
      );
      const snap = await getDocs(q);

      if (snap.empty) {
        alert("User not found. Ask them to sign up first.");
        return;
      }

      const invitedUser = snap.docs[0];

      // Create invite
      await addDoc(collection(db, "invites"), {
        teamId: team.id,
        teamName: team.name,
        invitedEmail: email,
        invitedUserId: invitedUser.id,
        invitedBy: user.uid,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      alert("Invite sent!");
      setEmail("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h4>Invite Member</h4>

      <input
        placeholder="User email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={sendInvite}>Send Invite</button>
      </div>
    </div>
  );
}
