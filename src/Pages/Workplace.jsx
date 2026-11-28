
import { useState } from "react";

import TaskForm from "../components/Tasks/TaskForm";
import TaskCard from "../components/Tasks/Taskcard";
import TaskFilter from "../components/Tasks/TaskFilter";
import '../css/Workplace.css';

import { useTasks } from "../Context/TaskContext";

function Workplace() {
  console.log("Workplace is rendering");

  const { tasks } = useTasks();

  const [activeFilter, setActiveFilter] = useState("All");
  const [editingTask, setEditingTask] = useState(null);

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {

    if (activeFilter === "Pending") {
      return !task.completed;
    }

    if (activeFilter === "Completed") {
      return task.completed;
    }

    return true;
  });
  console.log("TaskProvider is rendering");

  return (
    <div className="workplace">

      <div className="workplace-header">
        <h1>My Workplace</h1>
        <p>Manage your tasks, notes and projects here.</p>
      </div>

      {/* Task Form */}
      <TaskForm
        editingTask={editingTask}
        setEditingTask={setEditingTask}
      />

      {/* Task Filter */}
      <TaskFilter
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {/* Task List */}
      <div className="task-list">

        <h2>
          {activeFilter === "All"
            ? "All Tasks"
            : `${activeFilter} Tasks`}
        </h2>

        {filteredTasks.length > 0 ? (

          filteredTasks.map((task) => (

            <TaskCard
              key={task.id}
              task={task}
              setEditingTask={setEditingTask}
            />

          ))

        ) : (

          <div className="empty-tasks">
            <h3>No tasks found</h3>
            <p>
              {activeFilter === "All"
                ? "Add your first task to get started!"
                : `You have no ${activeFilter.toLowerCase()} tasks.`}
            </p>
          </div>

        )}

      </div>
        
    </div>
  );
}

export default Workplace;
