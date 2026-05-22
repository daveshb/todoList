import { useEffect, useState } from "react";

interface CardProps {
  description: string;
  state: "pending" | "inProgress" | "done";
  startDate: number | undefined;
  endDate: number | undefined;
  id: string;
  handleStart: (id: string) => void;
  handleEnd: (id: string) => void;
  handleDelete: (id: string) => void;
}

export const Card = ({
  description,
  state,
  startDate,
  id,
  handleStart,
  handleEnd,
  handleDelete,
}: CardProps) => {
  const [TimeInProgress, setTimeInProgress] = useState("");

  useEffect(() => {
    if (!startDate) {
      return;
    }
    const interval = setInterval(() => {

      const diffTime = Date.now() - startDate;
      const diffFormated = new Date(diffTime).toISOString();
      setTimeInProgress(diffFormated.slice(11, 19));
      
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <div
      className={`card2 ${state == "inProgress" ? "card-ip" : ""} ${state == "done" ? "card-done" : ""} `}
    >
      <div>{description}</div>
      <div>{state}</div>
      <div>La tarea lleva: {TimeInProgress}</div>

      {state == "pending" && (
        <button
          onClick={() => {
            handleStart(id);
          }}
        >
          Inciar tarea
        </button>
      )}

      {state == "inProgress" && (
        <button
          onClick={() => {
            handleEnd(id);
          }}
        >
          Finalizar tarea
        </button>
      )}

      {state == "done" && (
        <button
          onClick={() => {
            handleDelete(id);
          }}
        >
          Eliminar
        </button>
      )}
    </div>
  );
};
