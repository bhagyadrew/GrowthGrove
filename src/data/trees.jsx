export const TREE_CATALOG = [
  {
    id: "Oak",
    unlockRule: { type: "default" },
    description: "Your starter tree.",
  },
  {
    id: "Pine",
    unlockRule: { type: "default" },
    description: "Your starter tree.",
  },
  {
    id: "Cherry Blossom",
    unlockRule: { type: "streak", value: 3 },
    description: "Unlocks at a 3-day streak.",
  },
  {
    id: "Willow",
    unlockRule: { type: "sessions", value: 10 },
    description: "Unlocks after 10 completed sessions.",
  },
  {
    id: "Maple",
    unlockRule: { type: "streak", value: 7 },
    description: "Unlocks at a 7-day streak.",
  },
  {
    id: "Baobab",
    unlockRule: { type: "sessions", value: 25 },
    description: "Unlocks after 25 completed sessions.",
  },
];

export function isUnlocked(tree, { streak, totalSessions }) {
  const rule = tree.unlockRule;
  if (rule.type === "default") return true;
  if (rule.type === "streak") return streak >= rule.value;
  if (rule.type === "sessions") return totalSessions >= rule.value;
  return false;
}

export function unlockDescription(tree) {
  const rule = tree.unlockRule;
  if (rule.type === "default") return "Available from the start";
  if (rule.type === "streak") return `Unlocks at a ${rule.value}-day streak`;
  if (rule.type === "sessions")
    return `Unlocks after ${rule.value} completed sessions`;
  return "";
}