import { useContext, useState } from "react";
import { TodoContext, type Todo } from "../context/TodoContext";

export default function TodoList() {
  const { todos, deleteTodo, updateTodo } = useContext(TodoContext);
  const [editId, setEditId] = useState<number | null>(null);
  const [newText, setNewText] = useState("");

  return (
    <ul className="p-4 space-y-2">
      {todos.map((todo: Todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-gray-100 p-2 rounded"
        >
          {editId === todo.id ? (
            <>
              <input
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="border p-1 flex-1 mr-2"
              />
              <button
                onClick={() => {
                  updateTodo(todo.id, newText);
                  setEditId(null);
                  setNewText("");
                }}
                className="bg-green-500 text-white px-2 rounded"
              >
                Saqlash
              </button>
            </>
          ) : (
            <>
              <span>{todo.text}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setNewText(todo.text);
                  }}
                  className="bg-yellow-400 px-2 rounded"
                >
                  Tahrir
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  O‘chirish
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
