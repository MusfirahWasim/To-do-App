import { useState } from "react";
import { Trash } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Drink 2 L of water", done: true },
    { id: 2, text: "Hangout with friends", done: true },
    { id: 3, text: "Read for 30 minutes", done: false },
    { id: 4, text: "Build the component", done: false },
    { id: 5, text: "Write unit tests", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [{ id: Date.now(), text, done: false }, ...prev]);
    setInput("");
  };

  const toggleDone = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  const filtered = todos.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Done") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;
  const progress = todos.length ? Math.round((doneCount / todos.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center p-12">
      <style>{`
        * { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; }
      `}</style>

      <div className="bg-white w-full max-w-4xl rounded-2xl p-14 shadow-2xl">

        {/* Header */}
        <div className="flex items-end justify-between mb-10 pb-8 border-b border-gray-100">
          <div>
            <p className="text-xs font-500 text-gray-400 uppercase tracking-widest mb-2">Task Manager</p>
            <h1 className="text-5xl font-700 text-[#1a1a2e]">To-Do List</h1>
          </div>
          <div className="text-right">
            <p className="text-6xl font-700 text-[#1a1a2e]">{progress}<span className="text-3xl text-gray-300">%</span></p>
            <p className="text-sm text-gray-400 mt-1">{doneCount} of {todos.length} completed</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-100 rounded-full mb-10 overflow-hidden">
          <div
            className="h-full bg-[#1a1a2e] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Input */}
        <div className="flex gap-3 mb-8">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a new task"
            className="flex-1 border border-gray-200 rounded-xl px-5 py-4 text-sm text-[#1a1a2e] outline-none focus:border-[#1a1a2e] transition-colors placeholder-gray-300 font-400"
          />
          <button
            onClick={addTodo}
            className="bg-[#1a1a2e] hover:opacity-80 text-white text-xl font-300 w-14 h-14 rounded-xl transition-opacity"
          >
            +
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-8">
          {["All", "Active", "Done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-lg text-sm font-500 transition-colors ${
                filter === f
                  ? "bg-[#1a1a2e] text-white"
                  : "text-gray-400 hover:text-[#1a1a2e]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Todo list */}
        <div className="space-y-1">
          {filtered.length === 0 && (
            <p className="text-center text-gray-300 py-14 text-sm">
              {filter === "Done" ? "Nothing completed yet" : "All clear"}
            </p>
          )}
          {filtered.map((todo) => (
            <div
              key={todo.id}
              className="group flex items-center gap-5 px-4 py-4 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <button
                onClick={() => toggleDone(todo.id)}
                className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                  todo.done ? "bg-[#1a1a2e] border-[#1a1a2e]" : "border-gray-300 hover:border-[#1a1a2e]"
                }`}
              >
                {todo.done && (
                  <svg viewBox="0 0 10 8" className="w-3 h-2" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>

              <span className={`flex-1 text-sm transition-colors ${
                todo.done ? "line-through text-gray-300" : "text-[#1a1a2e]"
              }`}>
                {todo.text}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-200 hover:text-red-400 transition-all flex items-center justify-center"
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {doneCount > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
            <button
              onClick={() => setTodos((p) => p.filter((t) => !t.done))}
              className="text-xs text-gray-300 hover:text-red-400 transition-colors"
            >
              Clear completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}