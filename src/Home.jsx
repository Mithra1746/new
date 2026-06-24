import Dashboard from "./Dashboard";

function Home() {

  const assignments =
    JSON.parse(localStorage.getItem("assignments")) || [];

  return (
    <div>
      <h1>Dashboard</h1>

      <Dashboard assignments={assignments} />
    </div>
  );
}

export default Home;