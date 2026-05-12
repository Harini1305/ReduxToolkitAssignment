import { useSelector, useDispatch } from "react-redux";

import { bookMovie, cancelMovie } from "../slices/MovieSlice";

import { useState } from "react";

const MovieUser = () => {
  const movies = useSelector((state) => state.movies);

  const dispatch = useDispatch();

  const [mname, setMname] = useState("");

  return (
    <>
      <h2>Movie User</h2>

      <input
        type="text"
        placeholder="Movie Name"
        onChange={(e) => setMname(e.target.value)}
      />

      <button
        onClick={() =>
          dispatch(
            bookMovie({
              moviename: mname,
            }),
          )
        }
      >
        Book Ticket
      </button>

      <button
        onClick={() =>
          dispatch(
            cancelMovie({
              moviename: mname,
            }),
          )
        }
      >
        Cancel Ticket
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

export default MovieUser;
