import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./auth/AuthContext";

function App() {
  const { user } = useAuth();

  if (user) {
    return <Dashboard />;
  }

  // change this later to real routing
  const showSignup = false;

  return showSignup ? <Signup /> : <Login />;
}

export default App;
