import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../api/apiConfig";

const useNoteLogic = () => {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotes = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest("/notes");
      setNotes(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createNote = async (formData) => {
    setError(null);

    try {
      const note = await apiRequest("/notes", {
        method: "POST",
        body: formData,
      });

      setNotes((prev) => [...prev, note]);
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const updateNote = async (id, updatedData) => {
    setError(null);

    try {
      const note = await apiRequest(`/notes/${id}`, {
        method: "PATCH",
        body: updatedData,
      });

      setNotes((prev) => prev.map((item) => (item._id === id ? note : item)));

      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const deleteNote = async (id) => {
    setError(null);

    try {
      await apiRequest(`/notes/${id}`, {
        method: "DELETE",
      });

      setNotes((prev) => prev.filter((note) => note._id !== id));
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return {
    notes,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    isLoading,
    error,
  };
};

export default useNoteLogic;
