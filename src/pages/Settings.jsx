import { useState, useEffect } from "react";

export default function Settings() {
  const [permission, setPermission] = useState("default");
  const [reminderTime, setReminderTime] = useState("19:00");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }
    const savedTime = localStorage.getItem("growthgrove_reminder_time");
    const savedEnabled = localStorage.getItem("growthgrove_reminder_enabled");
    if (savedTime) setReminderTime(savedTime);
    if (savedEnabled === "true") setEnabled(true);
  }, []);

  async function handleEnable() {
    if (!("Notification" in window)) {
      alert("Your browser doesn't support notifications.");
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === "granted") {
      setEnabled(true);
      localStorage.setItem("growthgrove_reminder_enabled", "true");
      localStorage.setItem("growthgrove_reminder_time", reminderTime);
    }
  }

  function handleDisable() {
    setEnabled(false);
    localStorage.setItem("growthgrove_reminder_enabled", "false");
  }

  function handleTimeChange(e) {
    const value = e.target.value;
    setReminderTime(value);
    localStorage.setItem("growthgrove_reminder_time", value);
  }

  return (
    <div className="min-h-screen forest-bg p-6">
      <h1 className="text-3xl font-bold text-green-950 mb-6">Settings</h1>

      <div className="bg-white/80 rounded-2xl p-6 max-w-md">
        <h2 className="text-lg font-semibold text-green-950 mb-2">
          Daily reminder
        </h2>
        <p className="text-sm text-green-700 mb-4">
          Get a browser notification if you haven't logged a session by this
          time each day.
        </p>

        <label className="block mb-2 text-sm font-semibold text-green-800">
          Remind me at
        </label>
        <input
          type="time"
          value={reminderTime}
          onChange={handleTimeChange}
          className="mb-4 p-2 rounded-lg border border-green-300"
        />

        {permission === "denied" && (
          <p className="text-red-600 text-xs mb-4">
            Notifications are blocked in your browser settings. Enable them
            for this site to use reminders.
          </p>
        )}

        {!enabled ? (
          <button
            onClick={handleEnable}
            className="bg-green-700 text-white px-6 py-2 rounded-full font-semibold text-sm"
          >
            Enable reminders
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-green-800 text-sm font-semibold">
              ✅ Reminders on
            </span>
            <button
              onClick={handleDisable}
              className="text-red-600 text-xs underline"
            >
              Turn off
            </button>
          </div>
        )}
      </div>
    </div>
  );
}