
import { useState, useEffect } from "react";
import { useTasks } from "../../Context/TaskContext";
import "../../css/TaskForm.css";

function TaskForm({ editingTask, setEditingTask }) {

  const { addTask, updateTask } = useTasks();

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });

  // Load task details when editing
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        subject: editingTask.subject || "",
        description: editingTask.description || "",
        dueDate: editingTask.dueDate || "",
        priority: editingTask.priority || "Medium",
      });
    }
  }, [editingTask]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    if (editingTask) {
      updateTask(editingTask.id, formData);
      setEditingTask(null);
    } else {
      addTask(formData);
    }

    setFormData({
      title: "",
      subject: "",
      description: "",
      dueDate: "",
      priority: "Medium",
    });
  };

  return (
    <div className="task-form-container">

      <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Task Title *</label>
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your task"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit">
            {editingTask ? "Update Task" : "Add Task"}
          </button>

          {editingTask && (
            <button
              type="button"
              onClick={() => {
                setEditingTask(null);
                setFormData({
                  title: "",
                  subject: "",
                  description: "",
                  dueDate: "",
                  priority: "Medium",
                });
              }}
            >
              Cancel
            </button>
          )}
        </div>

      </form>
    </div>
  );
}

export default TaskForm;
