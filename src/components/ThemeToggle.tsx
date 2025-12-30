"use client";

import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 dark:text-white"
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}
