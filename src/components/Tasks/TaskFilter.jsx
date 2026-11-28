
import "../../css/TaskFilter.css";

function TaskFilter({ activeFilter, setActiveFilter }) {

  const filters = [
    "All",
    "Pending",
    "Completed",
  ];

  return (
    <div className="task-filter">

      {filters.map((filter) => (

        <button
          key={filter}
          className={
            activeFilter === filter ? "active" : ""
          }
          onClick={() => setActiveFilter(filter)}
        >
          {filter}
        </button>

      ))}

    </div>
  );
}

export default TaskFilter;
