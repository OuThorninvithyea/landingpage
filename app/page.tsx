"use client";

import { useState, useEffect } from "react";

interface Todo {
  ID: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch todos on load
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      // Use localhost:8080 directly or configure proxy. Assuming direct for now or proxy setup.
      // Based on previous code, they were using /api/v1/add.
      // We'll use the full backend URL if no proxy, or relative if proxy exists.
      // Given the user prompt didn't specify proxy config, I will try to use the full URL
      // but typically we need CORS. I enabled CORS in backend.
      const res = await fetch("http://localhost:8080/api/todos");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      // data might be null if empty
      setTodos(data || []);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!inputValue.trim()) return;

    try {
      const response = await fetch("http://localhost:8080/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputValue }),
      });

      if (response.ok) {
        setInputValue("");
        fetchTodos(); // Refresh list
      } else {
        console.error("Failed to add todo");
      }
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/todos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchTodos(); // Refresh list
      } else {
        console.error("Failed to delete todo");
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-start justify-center w-full">
          <h1 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white">
            Todo List
          </h1>

          <div className="flex gap-2 mb-8 w-full">
            <input
              className="flex-1 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 bg-transparent text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              onKeyPress={(e) => e.key === "Enter" && handleAdd()}
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 transition-colors shadow-sm active:scale-95"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>

          <ul className="w-full space-y-2">
            {isLoading ? (
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                Loading...
              </p>
            ) : todos.length === 0 ? (
              <p className="text-zinc-500 dark:text-zinc-400 text-sm italic">
                No todos yet. Add one above!
              </p>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo.ID}
                  className="flex items-center justify-between px-4 py-3 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-lg text-zinc-800 dark:text-zinc-200 animate-in fade-in slide-in-from-left-2 duration-300"
                >
                  <div className="flex items-center">
                    <span
                      className={`w-2 h-2 rounded-full mr-3 ${
                        todo.completed ? "bg-green-500" : "bg-blue-500"
                      }`}
                    ></span>
                    {todo.text}
                  </div>
                  <button
                    onClick={() => handleDelete(todo.ID)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                  >
                    Delete
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}
