import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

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

export default function Dashboard() {
  const { user } = useAuth();
  const [treeCount, setTreeCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(
          collection(db, "sessions"),
          where("uid", "==", user.uid),
          where("completed", "==", true)
        );
        const snapshot = await getDocs(q);

        setTreeCount(snapshot.size);

        const sessionDates = new Set();
        snapshot.docs.forEach((doc) => {
          const data = doc.data();
          if (data.startedAt?.toDate) {
            sessionDates.add(toLocalDateString(data.startedAt.toDate()));
          }
        });

        setStreak(calculateStreak(sessionDates));
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  return (
    <div className="min-h-screen forest-bg p-6">
      <header className="mb-4">
        <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
          {loading ? "..." : `Day ${streak} streak`}
        </p>
        <h1 className="text-3xl font-bold text-green-950">Your grove 🌱</h1>
      </header>

      {error && (
        <p className="text-red-600 text-sm mb-4">
          Couldn't load your data. Check your connection and refresh.
        </p>
      )}

      <div className="flex gap-2 mb-6">
        <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
          🔥 {loading ? "..." : streak}-day streak
        </span>
        <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
          🌳 {loading ? "..." : treeCount} trees
        </span>
      </div>

      <div className="bg-white/60 rounded-3xl h-96 flex items-center justify-center">
        <p className="text-green-700 text-sm">Your trees will grow here 🌿</p>
      </div>
    </div>
  );
}