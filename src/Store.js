import { configureStore } from "@reduxjs/toolkit";

import movieReducer from "./slices/MovieSlice";
import bookReducer from "./slices/BookSlice";

export const Store = configureStore({
  reducer: {
    movies: movieReducer,
    books: bookReducer,
  },
});
