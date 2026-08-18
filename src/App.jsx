function App() {
  return (
    <div className="min-h-screen bg-[#F3F1E7] p-6">
      {/* Header */}
      <header className="mb-4">
        <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
          Day 1 streak
        </p>
        <h1 className="text-3xl font-bold text-green-950">
          Your grove 🌳
        </h1>
      </header>

      {/* Stat pills */}
      <div className="flex gap-2 mb-6">
        <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
          🔥 1-day streak
        </span>
        <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
          🌲 0 trees
        </span>
      </div>

      {/* Grove ground area (placeholder for now) */}
      <div className="bg-green-100 rounded-3xl h-96 flex items-center justify-center">
        <p className="text-green-700 text-sm">
          Your trees will grow here 🌱
        </p>
      </div>
    </div>
  );
}

export default App;