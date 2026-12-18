import { useParams, Link } from "react-router-dom";

function TaskDetails({ tasks }) {

  const { id } = useParams();

  const task = tasks.find(
    task => task.id.toString() === id
  );

  if (!task) {
    return (
      <div className="page">
        <h2>Task Not Found</h2>
        <Link to="/tasks">Back to Tasks</Link>
      </div>
    );
  }

  return (
    <div className="page">

      <h1>Task Details</h1>

      <h2>{task.description}</h2>

      <p>
        <b>Priority:</b> {task.priority}
      </p>

      <p>
        <b>Category:</b> {task.category}
      </p>

      <p>
        <b>Due:</b> {task.due}
      </p>

      <p>
        <b>Status:</b> {task.status}
      </p>

      <Link to="/tasks">
        Back to Tasks
      </Link>

    </div>
  );
}

export default TaskDetails;