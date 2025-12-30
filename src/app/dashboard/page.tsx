"use client";
import DashboardNavbar from "@/components/DashboardNavbar";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  const loadNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const saveNote = async () => {
    const method = editId ? "PUT" : "POST";

    await fetch("/api/notes", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editId,
        title,
        content
      })
    });

    setTitle("");
    setContent("");
    setEditId(null);
    loadNotes();
  };

  const deleteNote = async (id: string) => {
    await fetch("/api/notes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });

    loadNotes();
  };

  return (
    <div className="min-h-screen bg-linear-to-r from-blue-500 via-indigo-500 to-violet-600">
      <DashboardNavbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-white">My Notes</h1>

        <div className="bg-white  p-4 rounded shadow mb-6">
          <input
            className="border p-2 w-full mb-2 text-black"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <textarea
            className="border p-2 w-full mb-2 text-black"
            placeholder="Content"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
          <button
            onClick={saveNote}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            {editId ? "Update Note" : "Add Note"}
          </button>
        </div>

        {notes.map((note: any) => (
          <div key={note._id} className="bg-white p-4 mb-3 rounded shadow">
            <h3 className="font-bold text-black">{note.title}</h3>
            <p className="text-black">{note.content}</p>

            <div className="mt-2 flex gap-2">
              <button
                className="text-blue-600"
                onClick={() => {
                  setEditId(note._id);
                  setTitle(note.title);
                  setContent(note.content);
                }}
              >
                Edit
              </button>
              <button
                className="text-red-600"
                onClick={() => deleteNote(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
