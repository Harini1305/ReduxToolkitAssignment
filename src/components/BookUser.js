import { useSelector, useDispatch } from "react-redux";

import { buyBook, returnBook } from "../slices/BookSlice";

import { useState } from "react";

const BookUser = () => {
  const books = useSelector((state) => state.books);

  const dispatch = useDispatch();

  const [bname, setBname] = useState("");

  return (
    <>
      <h2>Book User</h2>

      <input
        type="text"
        placeholder="Book Name"
        onChange={(e) => setBname(e.target.value)}
      />

      <button
        onClick={() =>
          dispatch(
            buyBook({
              bookname: bname,
            }),
          )
        }
      >
        Buy Book
      </button>

      <button
        onClick={() =>
          dispatch(
            returnBook({
              bookname: bname,
            }),
          )
        }
      >
        Return Book
      </button>

      <h3>Available Books</h3>

      {Object.entries(books).map(([name, qty]) => (
        <h4 key={name}>
          {name} - {qty}
        </h4>
      ))}
    </>
  );
};

export default BookUser;
