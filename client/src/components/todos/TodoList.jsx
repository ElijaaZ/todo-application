import styles from "../../styles/todos.module.css";
import { FaTrash } from "react-icons/fa";
import { useModal } from "../context/ModalContext";

const TodoList = ({ todos, deleteTodo, updateTodo }) => {
  const { openModal } = useModal();

  const handleEditClick = (todo) => {
    openModal("edit-todo", {
      ...todo,
      onTodoUpdated: updateTodo,
    });
  };

  const handleViewClick = (todo) => {
    openModal("view-todo", {
      ...todo,
      onEdit: () => handleEditClick(todo),
    });
  };

  return (
    <ul className={styles.todoList}>
      {todos.map((todo) => (
        <li key={todo._id} className={styles.todoItem}>
          <div className={styles.todoBox}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={todo.completed ?? false}
              onChange={(e) =>
                updateTodo(todo._id, {
                  completed: e.target.checked,
                })
              }
            />

            <div
              className={styles.todoContent}
              onClick={() => handleViewClick(todo)}
            >
              <strong>{todo.title}</strong>
            </div>

            <div className={styles.todo_info}>
              <button
                className={styles.edit_button}
                onClick={() => handleEditClick(todo)}
              >
                EDIT
              </button>

              <FaTrash
                style={{ fontSize: "22px", color: "#ff6500" }}
                onClick={() => deleteTodo(todo._id)}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
