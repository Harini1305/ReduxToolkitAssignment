import { useSelector, useDispatch } from "react-redux";
import { addMovie, removeMovie } from "../slices/MovieSlice";

import { useState } from "react";

const MovieAdmin = () => {
  const movies = useSelector((state) => state.movies);

  const dispatch = useDispatch();

  const [mname, setMname] = useState("");
  const [tickets, setTickets] = useState(0);

  return (
    <>
      <h2>Movie Admin</h2>

      <input
        type="text"
        placeholder="Movie Name"
        onChange={(e) => setMname(e.target.value)}
      />

      <input
        type="number"
        placeholder="Tickets"
        onChange={(e) => setTickets(Number(e.target.value))}
      />

      <button
        onClick={() =>
          dispatch(
            addMovie({
              moviename: mname,
              tickets: tickets,
            }),
          )
        }
      >
        Add Movie
      </button>

      <br />
      <br />

      <button
        onClick={() =>
          dispatch(
            removeMovie({
              moviename: mname,
            }),
          )
        }
      >
        Remove Movie
      </button>

      <h3>Available Movies</h3>

      {Object.entries(movies).map(([name, qty]) => (
        <h4 key={name}>
          {name} - {qty}
        </h4>
      ))}
    </>
  );
};

export default MovieAdmin;
