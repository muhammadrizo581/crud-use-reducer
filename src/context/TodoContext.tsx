import { createContext, useReducer, type ReactNode } from "react";

// 🔹 Tiplar
export interface Todo {
  id: number;
  text: string;
}

interface TodoState {
  todos: Todo[];
}

type TodoAction =
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "DELETE_TODO"; payload: number }
  | { type: "UPDATE_TODO"; payload: Todo };

// 🔹 Dastlabki holat
const initialState: TodoState = {
  todos: [],
};

// 🔹 Reducer
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "ADD_TODO":
      return { ...state, todos: [...state.todos, action.payload] };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id ? action.payload : todo
        ),
      };

    default:
      return state;
  }
}

// 🔹 Context tipi
interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  deleteTodo: (id: number) => void;
  updateTodo: (id: number, newText: string) => void;
}

// 🔹 Context yaratamiz
export const TodoContext = createContext<TodoContextType>({
  todos: [],
  addTodo: () => {},
  deleteTodo: () => {},
  updateTodo: () => {},
});

// 🔹 Provider komponent
export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now(), text };
    dispatch({ type: "ADD_TODO", payload: newTodo });
  };

  const deleteTodo = (id: number) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  };

  const updateTodo = (id: number, newText: string) => {
    dispatch({ type: "UPDATE_TODO", payload: { id, text: newText } });
  };

  return (
    <TodoContext.Provider
      value={{ todos: state.todos, addTodo, deleteTodo, updateTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
}
