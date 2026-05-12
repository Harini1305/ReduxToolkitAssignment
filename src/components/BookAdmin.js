import { useSelector, useDispatch } from "react-redux";

import { addBook, removeBook } from "../slices/BookSlice";

import { useState } from "react";

const BookAdmin = () => {
  const books = useSelector((state) => state.books);

  const dispatch = useDispatch();

  const [bname, setBname] = useState("");
  const [quantity, setQuantity] = useState(0);

  return (
    <>
      <h2>Book Admin</h2>

      <input
        type="text"
        placeholder="Book Name"
        onChange={(e) => setBname(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantity"
        onChange={(e) => setQuantity(Number(e.target.value))}
      />

      <button
        onClick={() =>
          dispatch(
            addBook({
              bookname: bname,
              quantity: quantity,
            }),
          )
        }
      >
        Add Book
      </button>

      <br />
      <br />

      <button
        onClick={() =>
          dispatch(
            removeBook({
              bookname: bname,
            }),
          )
        }
      >
        Remove Book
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

export default BookAdmin;
