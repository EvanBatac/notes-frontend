import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import Spinner from "./Spinner";

export default function NoteForm({
  onNoteCreated,
  onNoteUpdated,
  onEditCancelled,
  editingNote,
}) {
  const [title, setTitle] = useState(editingNote?.title ?? "");
  const [content, setContent] = useState(editingNote?.content ?? "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { token } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      setIsLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingNote) {
        const res = await axios.patch(
          `http://localhost:3000/notes/${editingNote.id}`,
          { title, content },
          config,
        );
        onNoteUpdated(res.data.data ?? res.data);
        toast.success("Note updated");
        onEditCancelled();
      } else {
        const res = await axios.post(
          "http://localhost:3000/notes",
          { title, content },
          config,
        );
        onNoteCreated(res.data);
      }
      setTitle("");
      setContent("");
    } catch (error) {
      const message = error.response?.data?.message ?? error.message;
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white shadow-md rounded-md w-full max-w-xl p-8">
        <h1 className="text-2xl text-gray-900 font-bold mb-6">
          {editingNote ? "Edit Note" : "Create New Note"}
        </h1>
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              required
              placeholder="Note title"
              className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 px-3 py-2"
              value={title}
              disabled={isLoading}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <textarea
              placeholder="Note content"
              rows={10}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              value={content}
              disabled={isLoading}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2"><Spinner className="h-4 w-4" /> Saving...</span>
            ) : editingNote ? "Save Changes" : "Create Note"}
          </button>
          {editingNote && (
            <button
              type="button"
              disabled={isLoading}
              onClick={onEditCancelled}
              className="w-full border border-gray-300 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
