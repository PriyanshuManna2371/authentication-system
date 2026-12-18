function Dashboard({ tasks }) {

  const total = tasks.length;

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  return (
    <div className="page">

      <h1>Dashboard</h1>

      <div className="cards">

        <div>
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>

        <div>
          <h2>{pending}</h2>
          <p>Pending Tasks</p>
        </div>

        <div>
          <h2>{completed}</h2>
          <p>Completed Tasks</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;