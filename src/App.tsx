import "./App.css";
import { useState } from "react";
import { Card } from "./components/Card";

interface todoListProps {
  id: string;
  title: string;
  startDate?: number | undefined;
  endDate?: number | undefined;
  state: "pending" | "inProgress" | "done";
}

function App() {
  const [valor, setValor] = useState("");
  const [todoList, setTodoList] = useState<todoListProps[]>([]);

  const addTask = () => {
    if (valor.trim() == "") {
      return;
    }
    const task: todoListProps = {
      id: crypto.randomUUID(),
      title: valor,
      state: "pending",
    };

    setTodoList([...todoList, task]);
    setValor("");
  };

  const startTask = (id: string) => {
    const taskFound = todoList.find((task) => task.id == id);
    if (taskFound) {
      taskFound.state = "inProgress";
      taskFound.startDate = Date.now();
    }
    setTodoList([...todoList]);
  };

  const endTask = (id: string) => {
    const taskFound = todoList.find((task) => task.id == id);
    if (taskFound) {
      taskFound.state = "done";
      taskFound.endDate = Date.now();
    }
    setTodoList([...todoList]);
  };

  const deleteTask = (id: string) => {
    const newArray = todoList.filter((task) => task.id != id);
    setTodoList([...newArray]);
  };

  return (
    <>
      <h1>Todo list</h1>

      <input
        onChange={(e) => {
          setValor(e.target.value);
        }}
        value={valor}
      />
      <button onClick={addTask}>Agregar tarea</button>

      {todoList.map((task) => {
        return (
          <div key={task.id}>
            <Card
              description={task.title}
              state={task.state}
              startDate={task.startDate}
              endDate={task.endDate}
              id={task.id}
              handleStart={startTask}
              handleEnd={endTask}
              handleDelete={deleteTask}
            />
          </div>
        );
      })}
    </>
  );
}

export default App;
