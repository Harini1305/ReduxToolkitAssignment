import { Link } from "react-router-dom";
import Routing from "./Routing";

const App = () => {
  return (
    <>
      <h1>Movie & Book Management System</h1>

      <Link to="/movieadmin">
        <button>Movie Admin</button>
      </Link>

      <Link to="/movieuser">
        <button>Movie User</button>
      </Link>

      <Link to="/bookadmin">
        <button>Book Admin</button>
      </Link>

      <Link to="/bookuser">
        <button>Book User</button>
      </Link>

      <hr />

      <Routing />
    </>
  );
};

export default App;
