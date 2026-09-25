import axios from "axios";
import { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { useAuth } from "../context/AuthContext";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingNote, setEditingNote] = useState(null);

  const { token } = useAuth();
  function handleNoteCreated(newNote) {
    setNotes((prev) => [...prev, newNote.data]);
  }
  function handleNoteUpdated(updatedNote) {
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
  }
  async function handleDelete(id) {
    try {
      await axios.delete(`http://localhost:3000/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    } catch (error) {
      setError(error.message);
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
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchNotes();
  }, [token]);
  return (
    <>
      {isloading && "Loading..."}
      {error && "Page not found"}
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
            onEdit={() => setEditingNote(note)}
          />
        ))}
      </div>
    </>
  );
}
