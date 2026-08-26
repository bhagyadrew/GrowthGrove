import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Grove() {
  const { user } = useAuth();
  const [trees, setTrees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrees() {
      const q = query(
        collection(db, "sessions"),
        where("uid", "==", user.uid),
        where("completed", "==", true)
      );
      const snapshot = await getDocs(q);
      setTrees(snapshot.docs.map((doc) => doc.data()));
      setLoading(false);
    }
    fetchTrees();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-6">Your Grove</h1>

      {loading && <p className="text-green-700 text-sm">Loading your grove...</p>}

      {!loading && trees.length === 0 && (
        <p className="text-green-700 text-sm">
          No trees yet — complete a session to grow your first one!
        </p>
      )}

      <div className="grid grid-cols-3 gap-4">
        {trees.map((t, i) => (
          <div key={i} className="bg-green-100 rounded-2xl p-4 text-center">
            🌳
            <p className="text-xs mt-1 text-green-700">{t.treeId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}