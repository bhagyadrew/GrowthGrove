import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import Tree from "../components/Tree";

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
    <div className="min-h-screen forest-bg p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-2">Your Grove</h1>
      <p className="text-green-700 text-sm mb-6">
        {trees.length} tree{trees.length !== 1 ? "s" : ""} grown so far
      </p>

      {loading && <p className="text-green-700 text-sm">Loading your grove...</p>}

      {!loading && trees.length === 0 && (
        <p className="text-green-700 text-sm">
          No trees yet — complete a session to grow your first one!
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 bg-white/50 rounded-3xl p-8">
        {trees.map((t, i) => (
          <Tree key={i} type={t.treeId} delay={i * 0.15} />
        ))}
      </div>
    </div>
  );
}