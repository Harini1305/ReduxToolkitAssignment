import { Routes, Route } from "react-router-dom";

import MovieAdmin from "./components/MovieAdmin";
import MovieUser from "./components/MovieUser";
import BookAdmin from "./components/BookAdmin";
import BookUser from "./components/BookUser";

const Routing = () => {
  return (
    <Routes>
      <Route path="/movieadmin" element={<MovieAdmin />} />
      <Route path="/movieuser" element={<MovieUser />} />
      <Route path="/bookadmin" element={<BookAdmin />} />
      <Route path="/bookuser" element={<BookUser />} />
    </Routes>
  );
};

export default Routing;
