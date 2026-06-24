function Dashboard({ assignments }) {

  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;

  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;

  const late = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  return (
    <div className="dashboard">

      <div className="card">
        <h3>Total</h3>
        <p>{assignments.length}</p>
      </div>

      <div className="card">
        <h3>Submitted</h3>
        <p>{submitted}</p>
      </div>

      <div className="card">
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>

      <div className="card">
        <h3>Late</h3>
        <p>{late}</p>
      </div>

    </div>
  );
}

export default Dashboard;