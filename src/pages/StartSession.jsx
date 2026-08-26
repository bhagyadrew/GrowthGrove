import { useState, useEffect, useRef } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import Tree from "../components/Tree";
import GrowingTree from "../components/GrowingTree";
import { TREE_CATALOG, isUnlocked, unlockDescription } from "../data/trees";

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function calculateStreak(sessionDates) {
  let streak = 0;
  let cursor = new Date();
  if (!sessionDates.has(toLocalDateString(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (sessionDates.has(toLocalDateString(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export default function StartSession() {
  const { user } = useAuth();
  const [duration, setDuration] = useState(25);
  const [tree, setTree] = useState("Oak");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [status, setStatus] = useState("idle");
  const [saving, setSaving] = useState(false);
  const [streak, setStreak] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    async function fetchProgress() {
      const q = query(
        collection(db, "sessions"),
        where("uid", "==", user.uid),
        where("completed", "==", true)
      );
      const snapshot = await getDocs(q);
      setTotalSessions(snapshot.size);

      const sessionDates = new Set();
      snapshot.docs.forEach((doc) => {
        const data = doc.data();
        if (data.startedAt?.toDate) {
          sessionDates.add(toLocalDateString(data.startedAt.toDate()));
        }
      });
      setStreak(calculateStreak(sessionDates));
    }
    fetchProgress();
  }, [user, status]);

  useEffect(() => {
    if (status !== "running") return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          handleSuccess();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [status]);

  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden && status === "running") {
        clearInterval(intervalRef.current);
        handleFail();
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [status]);

  async function handleSuccess() {
    setStatus("success");
    setSaving(true);
    try {
      await addDoc(collection(db, "sessions"), {
        uid: user.uid,
        treeId: tree,
        durationPlannedMin: duration,
        durationActualMin: duration,
        completed: true,
        interrupted: false,
        startedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Failed to save session:", err);
    } finally {
      setSaving(false);
    }
  }

  async function handleFail() {
    setStatus("failed");
    try {
      await addDoc(collection(db, "sessions"), {
        uid: user.uid,
        treeId: tree,
        durationPlannedMin: duration,
        durationActualMin: 0,
        completed: false,
        interrupted: true,
        startedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Failed to save session:", err);
    }
  }

  function startSession() {
    setSecondsLeft(duration * 60);
    setStatus("running");
  }

  function giveUp() {
    clearInterval(intervalRef.current);
    handleFail();
  }

  function reset() {
    setStatus("idle");
    setSecondsLeft(0);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const totalSeconds = duration * 60;
  const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0;
  const progressStats = { streak, totalSessions };

  return (
    <div className="min-h-screen forest-bg p-6">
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
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 max-w-xl">
            {TREE_CATALOG.map((t) => {
              const unlocked = isUnlocked(t, progressStats);
              return (
                <button
                  key={t.id}
                  disabled={!unlocked}
                  onClick={() => setTree(t.id)}
                  className={`p-3 rounded-xl border text-left text-sm transition ${
                    !unlocked
                      ? "opacity-50 cursor-not-allowed border-gray-300 bg-gray-100"
                      : tree === t.id
                      ? "border-green-700 bg-green-100"
                      : "border-green-300 bg-white/60"
                  }`}
                >
                  <p className="font-semibold text-green-900">
                    {unlocked ? t.id : `🔒 ${t.id}`}
                  </p>
                  <p className="text-xs text-green-700">
                    {unlockDescription(t)}
                  </p>
                </button>
              );
            })}
          </div>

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
          <div className="w-56 h-56 mx-auto mb-2">
            <GrowingTree progress={progress} />
          </div>
          <p className="text-sm text-green-700 mb-2">Growing your {tree}...</p>
          <p className="text-6xl font-bold text-green-950 mb-6">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </p>
          <p className="text-xs text-green-600 mb-6">
            Stay on this tab or your tree won't grow!
          </p>
          <button onClick={giveUp} className="text-red-600 text-sm underline">
            Give up
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="text-center">
          <div className="w-40 h-40 mx-auto mb-4">
            <Tree type={tree} />
          </div>
          <h2 className="text-2xl font-bold text-green-950 mb-2">
            Your {tree} grew!
          </h2>
          <p className="text-sm text-green-700 mb-6">
            {saving ? "Saving..." : `Session complete — ${duration} minutes focused.`}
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