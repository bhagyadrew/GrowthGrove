import { useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function useReminder(user) {
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(async () => {
      const enabled = localStorage.getItem("growthgrove_reminder_enabled");
      const reminderTime = localStorage.getItem("growthgrove_reminder_time");
      const lastFired = localStorage.getItem("growthgrove_reminder_last_fired");

      if (enabled !== "true" || !reminderTime) return;
      if (Notification.permission !== "granted") return;

      const now = new Date();
      const todayStr = toLocalDateString(now);
      const [hh, mm] = reminderTime.split(":").map(Number);
      const targetMinutes = hh * 60 + mm;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();

      // Only fire once per day, at or after the target time
      if (nowMinutes < targetMinutes) return;
      if (lastFired === todayStr) return;

      // Check if a session was already completed today
      const q = query(
        collection(db, "sessions"),
        where("uid", "==", user.uid),
        where("completed", "==", true)
      );
      const snapshot = await getDocs(q);
      const hasSessionToday = snapshot.docs.some((doc) => {
        const data = doc.data();
        return (
          data.startedAt?.toDate &&
          toLocalDateString(data.startedAt.toDate()) === todayStr
        );
      });

      if (!hasSessionToday) {
        new Notification("GrowthGrove 🌱", {
          body: "You haven't grown a tree today — start a session!",
        });
      }

      localStorage.setItem("growthgrove_reminder_last_fired", todayStr);
    }, 60000); // check every minute

    return () => clearInterval(interval);
  }, [user]);
}