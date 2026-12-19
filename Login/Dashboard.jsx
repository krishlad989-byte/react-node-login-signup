
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Welcome to Dashboard!</h1>
      <p>You are successfully logged in.</p>

      <Link to="/">Logout</Link>
    </div>
  );
}

export default Dashboard;
