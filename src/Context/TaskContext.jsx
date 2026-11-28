import { createContext, useState, useContext, useEffect } from "react";
import{
    getTasks,
    addTask as addTaskService,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService,
  toggleTask as toggleTaskService,
} from '../Service/taskService';

const TaskContext = createContext();

export function TaskProvider({children}) {
    const [tasks, setTasks] = useState(() => getTasks());

  // Add task
  const addTask = (task) => {
    const updatedTasks = addTaskService(task);
    setTasks(updatedTasks);
  };

  // Edit task
  const updateTask = (id, updatedData) => {
    const updatedTasks = updateTaskService(id, updatedData);
    setTasks(updatedTasks);
  };

  // Delete task
  const deleteTask = (id) => {
    const updatedTasks = deleteTaskService(id);
    setTasks(updatedTasks);
  };

  // Toggle completion
  const toggleTask = (id) => {
    const updatedTasks = toggleTaskService(id);
    setTasks(updatedTasks);
  };
  console.log("TaskProvider is rendering");

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook
export function useTasks() {
  return useContext(TaskContext);
}
export default TaskProvider;
