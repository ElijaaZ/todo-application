import { useState } from "react";
import styles from "../../styles/notes.module.css";
import modalStyles from "../../styles/modal.module.css";

const NoteModal = ({ onClose, onCreate }) => {
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const success = await onCreate(data);

      if (success) {
        onClose();
      } else {
        setError("Could not save note. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred.");
    }
  };

  return (
    <>
      <div className={modalStyles.modal_overlay} onClick={onClose} />

      <div className={modalStyles.modal}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Create Note
        </h2>

        <form onSubmit={handleSubmit} className={styles.noteForm}>
          <input name="title" type="text" placeholder="Title" required />

          <textarea name="description" placeholder="Description" />

          {error && (
            <p role="alert" style={{ color: "red" }}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.note_button}>
            Create
          </button>
        </form>

        <button className={modalStyles.close_btn} onClick={onClose}>
          X
        </button>
      </div>
    </>
  );
};

export default NoteModal;
