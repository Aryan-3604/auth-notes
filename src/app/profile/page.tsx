"use client";

import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  if (!user)
    return <p className="p-6 text-white">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-linear-to-r from-blue-500 via-indigo-500 to-violet-600">

      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6 text-gray-900 text-center">
          My Profile
        </h2>

        <div className="space-y-3 text-gray-800">

          <div className="flex justify-between">
            <span className="font-semibold">Email</span>
            <span>{user.email}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">User ID</span>
            <span className="text-sm break-all">{user.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Account Status</span>
            <span className="text-green-600 font-medium">
              {user.isVerified ? "Verified" : "Not Verified"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Member Since</span>
            <span>
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "—"}
            </span>
          </div>

        </div>

        {/* Divider */}
        <div className="my-6 border-t" />

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
            onClick={() => alert("Feature coming soon")}
          >
            Edit Profile
          </button>

          <button
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
            onClick={() => alert("Password change coming soon")}
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}

