import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/ToDoForm";
import TodoList from "./components/ToDoList";

export default function App() {
  return (
    <TodoProvider>
      <div className="max-w-md mx-auto mt-10 bg-white shadow rounded">
        <h1 className="text-center text-2xl font-bold p-4">📝 CRUD Todo App</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
}
