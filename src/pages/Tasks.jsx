import { Link } from "react-router-dom";
import { useState } from "react";

function Tasks({
  tasks,
  deleteTask,
  completeTask
}) {

  const [filter, setFilter] = useState("All");

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter(task => task.priority === filter);

  return (
    <div className="page">

      <h1>Tasks</h1>

      <label>Filter by Priority: </label>

      <select
        value={filter}
        onChange={e => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {filteredTasks.map(task => (

        <div className="task" key={task.id}>

          <h3>{task.description}</h3>

          <p>
            Priority: {task.priority}
          </p>

          <p>
            Category: {task.category}
          </p>

          <p>
            Due: {task.due}
          </p>

          <p>
            Status: {task.status}
          </p>

          <Link to={`/tasks/${task.id}`}>
            View Details
          </Link>

          <br />

          {task.status === "Pending" && (
            <button
              onClick={() => completeTask(task.id)}
            >
              Complete
            </button>
          )}

          <button
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default Tasks;