const TREE_SVGS = {
  Oak: (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <rect x="45" y="70" width="10" height="45" rx="3" fill="#6B4226" />
      <circle cx="50" cy="55" r="32" fill="#4C9A5B" />
      <circle cx="30" cy="65" r="20" fill="#5CAE68" />
      <circle cx="70" cy="65" r="20" fill="#5CAE68" />
      <circle cx="50" cy="35" r="22" fill="#6DBE77" />
    </svg>
  ),
  Pine: (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <rect x="45" y="90" width="10" height="25" rx="2" fill="#5C3A21" />
      <polygon points="50,15 25,55 75,55" fill="#2F6B4F" />
      <polygon points="50,35 20,75 80,75" fill="#357A58" />
      <polygon points="50,55 15,100 85,100" fill="#3E8A63" />
    </svg>
  ),
  "Cherry Blossom": (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <rect x="46" y="70" width="8" height="45" rx="3" fill="#7A5C4F" />
      <circle cx="50" cy="55" r="30" fill="#F9C9D6" />
      <circle cx="28" cy="60" r="18" fill="#FBB8CB" />
      <circle cx="72" cy="60" r="18" fill="#FBB8CB" />
      <circle cx="50" cy="32" r="20" fill="#FDD6E1" />
      <circle cx="40" cy="45" r="3" fill="#E8849E" />
      <circle cx="60" cy="50" r="3" fill="#E8849E" />
      <circle cx="52" cy="65" r="3" fill="#E8849E" />
    </svg>
  ),
  Willow: (
  <svg viewBox="0 0 100 120" className="w-full h-full">
    <rect x="46" y="60" width="8" height="55" rx="3" fill="#6B5A3E" />
    <circle cx="50" cy="45" r="26" fill="#8FAE6B" />
    <path d="M35 55 Q30 90 25 115" stroke="#7A9B5C" strokeWidth="2" fill="none" />
    <path d="M45 58 Q42 92 38 115" stroke="#7A9B5C" strokeWidth="2" fill="none" />
    <path d="M55 58 Q58 92 62 115" stroke="#7A9B5C" strokeWidth="2" fill="none" />
    <path d="M65 55 Q70 90 75 115" stroke="#7A9B5C" strokeWidth="2" fill="none" />
  </svg>
),
Maple: (
  <svg viewBox="0 0 100 120" className="w-full h-full">
    <rect x="46" y="75" width="8" height="40" rx="3" fill="#6B4226" />
    <circle cx="50" cy="55" r="30" fill="#E0793C" />
    <circle cx="30" cy="62" r="18" fill="#D6672E" />
    <circle cx="70" cy="62" r="18" fill="#D6672E" />
    <circle cx="50" cy="32" r="20" fill="#EA8B4F" />
  </svg>
),
Baobab: (
  <svg viewBox="0 0 100 120" className="w-full h-full">
    <rect x="40" y="55" width="20" height="60" rx="8" fill="#9C7A4E" />
    <circle cx="35" cy="35" r="14" fill="#6DBE77" />
    <circle cx="50" cy="25" r="16" fill="#5CAE68" />
    <circle cx="65" cy="35" r="14" fill="#6DBE77" />
  </svg>
),
};

export default function Tree({ type, delay = 0 }) {
  const svg = TREE_SVGS[type] || TREE_SVGS.Oak;
  return (
    <div
      className="w-full h-32 flex items-end justify-center tree-grow"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="tree-sway w-24 h-32">{svg}</div>
    </div>
  );
}