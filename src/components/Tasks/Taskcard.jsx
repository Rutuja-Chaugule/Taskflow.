
import { useTasks } from "../../Context/TaskContext";
import "../../css/Taskcard.css";

function Taskcard({ task, setEditingTask }) {

  const { toggleTask, deleteTask } = useTasks();

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      deleteTask(task.id);
    }
  };

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>

      <div className="task-card-content">

        <div className="task-card-header">

          <h3>{task.title}</h3>

          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>

        </div>

        {task.subject && (
          <p className="task-subject">
            {task.subject}
          </p>
        )}

        {task.description && (
          <p className="task-description">
            {task.description}
          </p>
        )}

        {task.dueDate && (
          <p className="task-date">
            Due: {task.dueDate}
          </p>
        )}

        <div className="task-status">
          <label>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            {task.completed ? "Completed" : "Pending"}
          </label>
        </div>

      </div>

      <div className="task-card-actions">

        <button
          className="edit-btn"
          onClick={() => setEditingTask(task)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default Taskcard;
