
import { Clock, CircleCheck } from "lucide-react";

function TaskOverview({ tasks }) {
  return (
    <section className="task-overview">
      <div className="section-heading">
        <div>
          <h3>Upcoming Tasks</h3>
          <p>Keep track of your academic work</p>
        </div>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task-item" key={task.id}>
            <div className="task-icon">
              {task.completed ? (
                <CircleCheck size={20} />
              ) : (
                <Clock size={20} />
              )}
            </div>

            <div className="task-details">
              <h4>{task.title}</h4>
              <p>{task.subject}</p>
            </div>

            <div className="task-meta">
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>

              <small>{task.dueDate}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TaskOverview;
