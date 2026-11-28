
const STORAGE_KEY = "taskflow_tasks";

// Get all tasks
export const getTasks = () => {
  try {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
  } catch (error) {
    console.error("Error retrieving tasks:", error);
    return [];
  }
};

// Save tasks
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error saving tasks:", error);
  }
};

// Add a new task
export const addTask = (task) => {
  const tasks = getTasks();

  const newTask = {
    id: crypto.randomUUID(),
    title: task.title,
    subject: task.subject || "",
    description: task.description || "",
    dueDate: task.dueDate || "",
    priority: task.priority || "Medium",
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const updatedTasks = [...tasks, newTask];

  saveTasks(updatedTasks);

  return updatedTasks;
};

// Update an existing task
export const updateTask = (id, updatedData) => {
  const tasks = getTasks();

  const updatedTasks = tasks.map((task) =>
    task.id === id
      ? { ...task, ...updatedData, id: task.id }
      : task
  );

  saveTasks(updatedTasks);

  return updatedTasks;
};

// Delete a task
export const deleteTask = (id) => {
  const tasks = getTasks();

  const updatedTasks = tasks.filter(
    (task) => task.id !== id
  );

  saveTasks(updatedTasks);

  return updatedTasks;
};

// Toggle task completion
export const toggleTask = (id) => {
  const tasks = getTasks();

  const updatedTasks = tasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks(updatedTasks);

  return updatedTasks;
};
