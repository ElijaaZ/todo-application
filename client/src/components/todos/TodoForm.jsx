import { useState } from "react";
import styles from "../../styles/todos.module.css";
import DatePickerModule from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const DatePicker = DatePickerModule.default ?? DatePickerModule;

const TodoForm = ({ mode = "create", onSubmit, onClose, initialData = {} }) => {
  const isEditing = mode === "edit";
  const label = isEditing ? "Update Todo" : "Create Todo";

  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    date: initialData.date ? new Date(initialData.date) : new Date(),
  });

  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const success = await onSubmit(formData);

      if (success) {
        onClose();
      } else {
        setError("Could not save todo. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred.");
    }
  };

  return (
    <div className={styles.createTodoContainer}>
      <h2 style={{ color: "black", marginBottom: "20px" }}>{label}</h2>

      <form className={styles.todoForm} onSubmit={handleSubmit}>
        <div className={styles.todoFormGroup}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleInputChange}
            required
            className={styles.todoInput}
          />
        </div>

        <div className={styles.todoFormGroup}>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleInputChange}
          />
        </div>

        <div className={styles.todoFormGroup}>
          <label>Date:</label>

          <DatePicker
            className={styles.datepicker}
            selected={formData.date}
            onChange={(date) => setFormData((prev) => ({ ...prev, date }))}
            dateFormat="yyyy-MM-dd"
          />
        </div>

        {error && (
          <p role="alert" style={{ color: "red" }}>
            {error}
          </p>
        )}

        <button type="submit" className={styles.createTodoBtn}>
          {label}
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
