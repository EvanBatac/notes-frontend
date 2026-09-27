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
          `${import.meta.env.VITE_API_URL}/notes/${editingNote.id}`,
          { title, content },
          config,
        );
        onNoteUpdated(res.data.data ?? res.data);
        toast.success("Note updated");
        onEditCancelled();
      } else {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/notes`,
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
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{editingNote ? "Update" : "Create"}</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
          {editingNote ? "Edit Note" : "Create New Note"}
            </h2>
          </div>
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 sm:block">Autosave ready</span>
        </div>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Title
            </label>
            <input
              type="text"
              required
              placeholder="Note title"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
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
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              value={content}
              disabled={isLoading}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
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
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
