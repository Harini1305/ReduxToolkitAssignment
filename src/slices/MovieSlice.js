import { createSlice } from "@reduxjs/toolkit";

const initialMovies = localStorage.getItem("movies")
  ? JSON.parse(localStorage.getItem("movies"))
  : {
      Pushpa: 50,
      Jawan: 40,
    };

const MovieSlice = createSlice({
  name: "movies",

  initialState: initialMovies,

  reducers: {
    addMovie: (state, action) => {
      const { moviename, tickets } = action.payload;

      state[moviename] = tickets;

      localStorage.setItem("movies", JSON.stringify(state));
    },

    removeMovie: (state, action) => {
      const { moviename } = action.payload;

      delete state[moviename];

      localStorage.setItem("movies", JSON.stringify(state));
    },

    bookMovie: (state, action) => {
      const { moviename } = action.payload;

      if (state[moviename] > 0) {
        state[moviename]--;
      }

      localStorage.setItem("movies", JSON.stringify(state));
    },

    cancelMovie: (state, action) => {
      const { moviename } = action.payload;

      state[moviename]++;

      localStorage.setItem("movies", JSON.stringify(state));
    },
  },
});

export const { addMovie, removeMovie, bookMovie, cancelMovie } =
  MovieSlice.actions;

export default MovieSlice.reducer;
