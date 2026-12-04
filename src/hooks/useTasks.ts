import { useCallback, useMemo, useState } from "react";
import { Status } from "../pages/HomePage/constant";
import { Task } from "../model/Task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = useCallback((name: string) => {
    const newTask = new Task({name});
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const toggleTask = useCallback((targetId: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === targetId
          ? { ...task, isCompleted: !task.isCompleted }
          : task,
      ),
    );
  }, []);

  const editTask = useCallback((targetId: number, name: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === targetId ? { ...task, name } : task)),
    );
  }, []);

  const deleteTask = useCallback((targetId: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== targetId));
  }, []);

  const active = tasks.filter((task) => !task.isCompleted).length;

  const counts = useMemo(() => {
    return {
      [Status.ALL]: tasks.length,
      [Status.ACTIVE]: active,
      [Status.COMPLETED]: tasks.length - active,
    }
  }, [tasks.length, active]);

  return { tasks, counts, addTask, toggleTask, editTask, deleteTask };
}
