function CompletedTasks({ tasks }) {

  const completedTasks = tasks.filter(
    task => task.status === "Completed"
  );

  return (
    <div className="page">

      <h1>Completed Tasks</h1>

      {completedTasks.length === 0 ? (
        <p>No completed tasks.</p>
      ) : (
        completedTasks.map(task => (

          <div className="task" key={task.id}>

            <h3>{task.description}</h3>

            <p>
              Category: {task.category}
            </p>

            <p>
              Priority: {task.priority}
            </p>

            <p>
              Status: {task.status}
            </p>

          </div>

        ))
      )}

    </div>
  );
}

export default CompletedTasks;