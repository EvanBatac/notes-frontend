import axios from "axios";
import { useEffect, useState } from "react";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchNotes() {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("token");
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
  }, []);
  return (
    <>
    
      {notes.map((note) => (
        <div key={note.id}>
          <h1>{note.title}</h1>
          <p>{note.content}</p>
        </div>
      ))}
    </>
  );
}
