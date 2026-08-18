import { useState } from "react";

const TREE_TYPES = ["Oak", "Pine", "Cherry Blossom"];

export default function StartSession() {
  const [duration, setDuration] = useState(25);
  const [tree, setTree] = useState(TREE_TYPES[0]);

  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-6">Start a session</h1>

      <label className="block mb-2 text-sm font-semibold text-green-800">Duration (min)</label>
      <select
        value={duration}
        onChange={(e) => setDuration(Number(e.target.value))}
        className="mb-6 p-2 rounded-lg border border-green-300"
      >
        {[25, 50].map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>

      <label className="block mb-2 text-sm font-semibold text-green-800">Tree type</label>
      <select
        value={tree}
        onChange={(e) => setTree(e.target.value)}
        className="mb-6 p-2 rounded-lg border border-green-300"
      >
        {TREE_TYPES.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <button className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold">
        Start {duration}m session
      </button>
    </div>
  );
}