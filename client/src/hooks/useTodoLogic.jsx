import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../api/apiConfig";
import PaginationHook from "./PaginationHook";

const useTodoLogic = () => {
  const [todos, setTodos] = useState([]);
  const [expandedTodo, setExpandedTodo] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { currentItems, totalPages, currentPage, goToPage } =
    PaginationHook(todos);

  const toggleTodo = (id) => {
    setExpandedTodo((prev) => (prev === id ? null : id));
  };

  const fetchTodos = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest("/todos");
      setTodos(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTodo = async (formData) => {
    setError(null);

    try {
      const todo = await apiRequest("/todos", {
        method: "POST",
        body: formData,
      });

      setTodos((prev) => [...prev, todo]);
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const updateTodo = async (id, updatedData) => {
    setError(null);

    try {
      const todo = await apiRequest(`/todos/${id}`, {
        method: "PATCH",
        body: updatedData,
      });

      setTodos((prev) => prev.map((item) => (item._id === id ? todo : item)));

      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const deleteTodo = async (id) => {
    setError(null);

    try {
      await apiRequest(`/todos/${id}`, {
        method: "DELETE",
      });

      setTodos((prev) => prev.filter((todo) => todo._id !== id));
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    currentItems,
    totalPages,
    currentPage,
    goToPage,
    expandedTodo,
    toggleTodo,
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    isLoading,
    error,
  };
};

export default useTodoLogic;
