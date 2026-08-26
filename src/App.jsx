import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import useReminder from "./hooks/useReminder";
import Dashboard from "./pages/Dashboard";
import StartSession from "./pages/StartSession";
import Grove from "./pages/Grove";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function NavBar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  useReminder(user);

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <nav className="flex flex-wrap gap-3 sm:gap-4 p-4 bg-white shadow-sm text-sm font-semibold text-green-800 items-center">
      <Link to="/">Dashboard</Link>
      <Link to="/session">Start Session</Link>
      <Link to="/grove">Grove</Link>
      <Link to="/settings">Settings</Link>
      {user && (
        <button onClick={handleLogout} className="ml-auto text-red-600">
          Log out
        </button>
      )}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavBar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/session" element={<ProtectedRoute><StartSession /></ProtectedRoute>} />
          <Route path="/grove" element={<ProtectedRoute><Grove /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;