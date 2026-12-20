import React from "react";
import styles from "../../styles/todos.module.css";
import Header from "../layout/Header";
import TodoList from "./TodoList";
import Pagination from "../Pagination";
import useTodoLogic from "../../hooks/useTodoLogic";

const Todos = () => {
  const {
    todos,
    currentItems,
    totalPages,
    currentPage,
    goToPage,
    expandedTodo,
    deleteTodo,
    updateTodo,
    createTodo,
    fetchTodos,
    isLoading,
    error,
  } = useTodoLogic();

  return (
    <>
      <Header createTodo={createTodo} />

      <div className={styles.todos_container}>
        {isLoading && (
          <p className="request-status" role="status">
            Loading tasks...
          </p>
        )}

        {error && (
          <div className="request-status" role="alert">
            <p>{error}</p>
            <button onClick={fetchTodos}>Reload tasks</button>
          </div>
        )}

        {!isLoading && !error && todos.length === 0 && (
          <p className="request-status">No tasks yet.</p>
        )}

        <TodoList
          todos={currentItems}
          expandedTodo={expandedTodo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
        />

        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            goToPage={goToPage}
          />
        )}
      </div>
    </>
  );
};

export default Todos;
