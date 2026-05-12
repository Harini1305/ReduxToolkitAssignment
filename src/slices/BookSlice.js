import { createSlice } from "@reduxjs/toolkit";

const initialBooks = localStorage.getItem("books")
  ? JSON.parse(localStorage.getItem("books"))
  : {
      Java: 100,
      DSA: 80,
    };

const BookSlice = createSlice({
  name: "books",

  initialState: initialBooks,

  reducers: {
    addBook: (state, action) => {
      const { bookname, quantity } = action.payload;

      state[bookname] = quantity;

      localStorage.setItem("books", JSON.stringify(state));
    },

    removeBook: (state, action) => {
      const { bookname } = action.payload;

      delete state[bookname];

      localStorage.setItem("books", JSON.stringify(state));
    },

    buyBook: (state, action) => {
      const { bookname } = action.payload;

      if (state[bookname] > 0) {
        state[bookname]--;
      }

      localStorage.setItem("books", JSON.stringify(state));
    },

    returnBook: (state, action) => {
      const { bookname } = action.payload;

      state[bookname]++;

      localStorage.setItem("books", JSON.stringify(state));
    },
  },
});

export const { addBook, removeBook, buyBook, returnBook } = BookSlice.actions;

export default BookSlice.reducer;
