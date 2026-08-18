import { useState, useEffect, useRef } from "react";

const TREE_TYPES = ["Oak", "Pine", "Cherry Blossom"];

export default function StartSession() {
  const [duration, setDuration] = useState(25);
  const [tree, setTree] = useState(TREE_TYPES[0]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | running | success | failed
  const intervalRef = useRef(null);

  // Countdown tick
  useEffect(() => {
    if (status !== "running") return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setStatus("success");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [status]);

  // Tab-switch / leave detection
  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden && status === "running") {
        clearInterval(intervalRef.current);
        setStatus("failed");
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [status]);

  function startSession() {
    setSecondsLeft(duration * 60);
    setStatus("running");
  }

  function giveUp() {
    clearInterval(intervalRef.current);
    setStatus("failed");
  }

  function reset() {
    setStatus("idle");
    setSecondsLeft(0);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-6">Start a session</h1>

      {status === "idle" && (
        <>
          <label className="block mb-2 text-sm font-semibold text-green-800">
            Duration (min)
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="mb-6 p-2 rounded-lg border border-green-300"
          >
            {[25, 50].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <label className="block mb-2 text-sm font-semibold text-green-800">
            Tree type
          </label>
          <select
            value={tree}
            onChange={(e) => setTree(e.target.value)}
            className="mb-6 p-2 rounded-lg border border-green-300"
          >
            {TREE_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <button
            onClick={startSession}
            className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold"
          >
            Start {duration}m session
          </button>
        </>
      )}

      {status === "running" && (
        <div className="text-center">
          <p className="text-sm text-green-700 mb-2">Growing your {tree}...</p>
          <p className="text-6xl font-bold text-green-950 mb-6">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </p>
          <p className="text-xs text-green-600 mb-6">
            Stay on this tab or your tree won't grow!
          </p>
          <button
            onClick={giveUp}
            className="text-red-600 text-sm underline"
          >
            Give up
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="text-center">
          <p className="text-6xl mb-4">🌳</p>
          <h2 className="text-2xl font-bold text-green-950 mb-2">
            Your {tree} grew!
          </h2>
          <p className="text-sm text-green-700 mb-6">
            Session complete — {duration} minutes focused.
          </p>
          <button
            onClick={reset}
            className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold"
          >
            Start another session
          </button>
        </div>
      )}

      {status === "failed" && (
        <div className="text-center">
          <p className="text-6xl mb-4">🥀</p>
          <h2 className="text-2xl font-bold text-red-800 mb-2">
            Session interrupted
          </h2>
          <p className="text-sm text-green-700 mb-6">
            Your tree didn't make it this time. Try again!
          </p>
          <button
            onClick={reset}
            className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}