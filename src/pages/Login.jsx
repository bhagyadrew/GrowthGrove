import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen forest-bg flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 rounded-2xl p-8 w-full max-w-sm shadow-sm"
      >
        <h1 className="text-2xl font-bold text-green-950 mb-6">
          {mode === "login" ? "Log in" : "Sign up"}
        </h1>

        <input
          type="email"
          aria-label="Email address"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 rounded-lg border border-green-300"
          required
        />
        <input
          type="password"
          aria-label="Password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 rounded-lg border border-green-300"
          required
        />

        {error && <p className="text-red-600 text-xs mb-3">{error}</p>}

        <button
          type="submit"
          className="w-full bg-green-700 text-white py-2 rounded-full font-semibold mb-3"
        >
          {mode === "login" ? "Log in" : "Sign up"}
        </button>

        <p className="text-xs text-center text-green-700">
          {mode === "login" ? "No account yet?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="underline font-semibold"
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </p>
      </form>
    </div>
  );
}