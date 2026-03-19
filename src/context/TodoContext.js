import { useContext, createContext } from "react";

export const TodoContext = createContext({
    todos: [{
        id: 1,
        title: "Sample Todo",
        completed: false,
    }
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
});

export const useTodo = () => useContext(TodoContext);

export const Todoprovider = TodoContext.Provider;