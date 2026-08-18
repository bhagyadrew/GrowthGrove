const mockTrees = ["Oak", "Pine", "Oak", "Cherry Blossom"];

export default function Grove() {
  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-6">Your Grove</h1>
      <div className="grid grid-cols-3 gap-4">
        {mockTrees.map((t, i) => (
          <div key={i} className="bg-green-100 rounded-2xl p-4 text-center">
            🌳
            <p className="text-xs mt-1 text-green-700">{t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}