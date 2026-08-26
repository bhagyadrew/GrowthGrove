import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [treeCount, setTreeCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCount() {
      const q = query(
        collection(db, "sessions"),
        where("uid", "==", user.uid),
        where("completed", "==", true)
      );
      const snapshot = await getDocs(q);
      setTreeCount(snapshot.size);
      setLoading(false);
    }
    fetchCount();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      <header className="mb-4">
        <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
          Day 1 streak
        </p>
        <h1 className="text-3xl font-bold text-green-950">Your grove 🌱</h1>
      </header>

      <div className="flex gap-2 mb-6">
        <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
          🔥 1-day streak
        </span>
        <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
          🌳 {loading ? "..." : treeCount} trees
        </span>
      </div>

      <div className="bg-green-100 rounded-3xl h-96 flex items-center justify-center">
        <p className="text-green-700 text-sm">Your trees will grow here 🌿</p>
      </div>
    </div>
  );
}