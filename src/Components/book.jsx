import React from "react";
import BookName from "./bookName";
import BookAuthor from "./bookAuthor";
import BookPrice from "./bookPrice";

function Book() {
  return (
    <>
      <BookName />
      <BookAuthor />
      <BookPrice />
    </>
  );
}

export default Book;
