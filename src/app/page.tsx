import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-blue-600 to-indigo-700 text-white">
      <div className="text-center max-w-xl px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Secure Notes App
        </h1>

        <p className="text-lg mb-8 opacity-90">
          Manage your notes safely with modern authentication and cloud storage.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/login"
            className="bg-white text-blue-700 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="border border-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-blue-700 transition"
          >
            Register
          </Link>
        </div>
      </div>

      <p className="absolute bottom-4 text-sm opacity-70">
        Write. Save. Secure.
      </p>
    </main>
  );
}
