import { useState, useContext, type FormEvent } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoForm() {
  const [text, setText] = useState("");
  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4">
      <input
        className="border rounded p-2 flex-1"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yangi vazifa kiriting..."
      />
      <button
        type="submit"
        className="bg-blue-500 text-white rounded px-4 py-1"
      >
        Qo‘shish
      </button>
    </form>
  );
}
