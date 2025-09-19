import React, { useState } from "react";

export default function TaskBoard() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, input.trim()]);
    setInput("");
  };

  return (
    <div className="bg-lightgray rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-refined text-plum mb-4">Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New task..."
          className="flex-1 p-2 border rounded-lg text-taupe"
        />
        <button
          onClick={addTask}
          className="bg-plum text-cream px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {tasks.map((t, i) => (
          <li
            key={i}
            className="p-2 bg-white rounded-lg text-taupe shadow-sm"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
