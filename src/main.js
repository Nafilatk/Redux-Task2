import { createStore, combineReducers } from "redux";

function Counter(state = { count: 0 }, action) {
  switch (action.type) {
    case "INCRE":
      return { count: state.count + 1 };
    case "DECRE":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Todo(state = { todos: [] }, action) {
  switch (action.type) {
    case "ADDTODO":
      return { todos: [...state.todos, action.payload] };
    case "REMOVETODO":
      return { todos: state.todos.filter((i) => i !== action.payload) };
    default:
      return state;
  }
}

const rootReducer = combineReducers({
  counter: Counter,
  todo: Todo,
});

const store = createStore(rootReducer);

store.subscribe(() => {
  document.getElementById("count").innerText = store.getState().counter.count;
  document.getElementById("todos").innerText = store
    .getState()
    .todo.todos.join(", ");
});

document.getElementById("incre").addEventListener("click", () => {
  store.dispatch({ type: "INCRE" });
});

document.getElementById("decre").addEventListener("click", () => {
  store.dispatch({ type: "DECRE" });
});

document.getElementById("addtodo").addEventListener("click", () => {
  const todoText = prompt("Enter todo:");
  store.dispatch({ type: "ADDTODO", payload: todoText });
});

document.getElementById("removetodo").addEventListener("click", () => {
  const todoText = prompt("Enter todo to remove:");
  store.dispatch({ type: "REMOVETODO", payload: todoText });
});
