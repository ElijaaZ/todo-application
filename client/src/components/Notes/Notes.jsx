import React from "react";
import Header from "../layout/Header";
import NotesCard from "./NotesCard";
import styles from "../../styles/notes.module.css";
import useNoteLogic from "../../hooks/useNoteLogic";

const Notes = () => {
  const {
    notes,
    createNote,
    updateNote,
    deleteNote,
    fetchNotes,
    isLoading,
    error,
  } = useNoteLogic();

  return (
    <>
      <Header createNote={createNote} />

      <div className={styles.notesContainer}>
        {isLoading && (
          <p className="request-status" role="status">
            Loading notes...
          </p>
        )}

        {error && (
          <div className="request-status" role="alert">
            <p>{error}</p>
            <button onClick={fetchNotes}>Reload notes</button>
          </div>
        )}

        {!isLoading && !error && notes.length === 0 && (
          <p className="request-status">No notes yet.</p>
        )}

        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <NotesCard
              key={note._id}
              note={note}
              onUpdate={updateNote}
              onDelete={deleteNote}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Notes;
