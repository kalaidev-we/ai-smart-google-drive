import { useAuth } from "../auth/AuthContext";
import { useTeam } from "../team/TeamContext";
import TeamsList from "../team/TeamsList";
import CreateTeam from "./CreateTeam";
import InviteMember from "../team/InviteMember";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { team } = useTeam();

  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>
      <p>Logged in as: {user.email}</p>

      <button onClick={logout}>Logout</button>

      <hr />

      <div style={{ display: "flex", gap: 40 }}>
        {/* LEFT SIDE */}
        <div style={{ width: 280 }}>
          <TeamsList />
          <CreateTeam />
        </div>

        {/* RIGHT SIDE */}
        <div style={{ flex: 1 }}>
          <h3>Selected Team</h3>

          {team ? (
            <>
              <p><strong>{team.name}</strong></p>

              {/* 👇 THIS IS WHERE InviteMember GOES */}
              <InviteMember />
            </>
          ) : (
            <p>No team selected</p>
          )}
        </div>
      </div>
    </div>
  );
}
