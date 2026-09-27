import axios from "axios";
import { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import Spinner from "../components/Spinner";
import { useNavigate } from "react-router-dom";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const { token, logout } = useAuth();
  const navigate = useNavigate();
  function handleNoteCreated(newNote) {
    setNotes((prev) => [...prev, newNote.data]);
    toast.success("Note created");
  }
  function handleNoteUpdated(updatedNote) {
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
  }
  async function handleDelete(id) {
    try {
      setDeletingId(id);
      await axios.delete(`${import.meta.env.VITE_API_URL}/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
      toast.success("Note deleted");
    } catch (error) {
      const message = error.response?.data?.message ?? error.message;
      setError(message);
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  }
  useEffect(() => {
    async function fetchNotes() {
      try {
        setIsLoading(true);

        const res = await axios.get(`${import.meta.env.VITE_API_URL}/notes`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setNotes(res.data.data);
        setError(null);
      } catch (error) {
        const message = error.response?.data?.message ?? error.message;
        setError(message);
        toast.error(`Could not load notes: ${message}`);
      } finally {
        setIsLoading(false);
      }
    }
    fetchNotes();
  }, [token]);
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white shadow-sm">N</div>
            <div>
              <p className="text-base font-bold tracking-tight">Notely</p>
              <p className="hidden text-xs text-slate-500 sm:block">Your space for clear thinking</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { logout(); navigate("/login"); }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">Workspace</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Your notes</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">Capture ideas, keep important details close, and pick up where you left off.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Total notes</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{notes.length}</p>
          </div>
        </div>

        {isloading && (
          <div className="mb-6 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-slate-600 shadow-sm">
            <Spinner />
            <span>Loading notes...</span>
          </div>
        )}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
        )}

        <NoteForm
          key={editingNote?.id ?? "new-note"}
          onNoteCreated={handleNoteCreated}
          onNoteUpdated={handleNoteUpdated}
          onEditCancelled={() => setEditingNote(null)}
          editingNote={editingNote}
        />

        {!isloading && notes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">✦</div>
            <h2 className="mt-5 text-lg font-semibold text-slate-900">Your notebook is empty</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Create your first note above. It will show up here for easy access.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={() => handleDelete(note.id)}
                isDeleting={deletingId === note.id}
                isDisabled={deletingId !== null}
                onEdit={() => setEditingNote(note)}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
