import axios from "axios";
import { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const { token } = useAuth();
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
      await axios.delete(`http://localhost:3000/notes/${id}`, {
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

        const res = await axios.get("http://localhost:3000/notes", {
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
    <>
      {isloading && (
        <div className="flex items-center justify-center gap-2 p-8 text-gray-600">
          <Spinner />
          <span>Loading notes...</span>
        </div>
      )}
      {error && (
        <div className="mx-auto mb-4 max-w-xl rounded-md bg-red-50 p-4 text-center text-sm text-red-700">
          {error}
        </div>
      )}
      <NoteForm
        key={editingNote?.id ?? "new-note"}
        onNoteCreated={handleNoteCreated}
        onNoteUpdated={handleNoteUpdated}
        onEditCancelled={() => setEditingNote(null)}
        editingNote={editingNote}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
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
    </>
  );
}
