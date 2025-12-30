"use client";

import { useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function DashboardNavbar() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <nav className="
      \r\n      \\r\\n      \r\n      
      sticky top-0 z-50\\r\\n \r\n  
      bg-transparent
      backdrop-blur-md
      border-b border-white/10
      px-6 py-4
      flex justify-between items-center
      text-white
    ">
      <h1
        className="text-lg font-bold cursor-pointer"
        onClick={() => router.push("/dashboard")}
      >
        NotesApp
      </h1>

      <div className="flex items-center gap-4">
        {/* <ThemeToggle /> */}

        <button
          onClick={() => router.push("/profile")}
          className="hover:underline"
        >
          Profile
        </button>

        <button
          onClick={logout}
          className="bg-red-500/80 hover:bg-red-600 text-white px-4 py-2 rounded transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
