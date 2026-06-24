import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Assignment Tracker</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/assignments">Assignments</Link>
      </div>
    </nav>
  );
}

export default Navbar;