import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useNavigate } from "react-router-dom";
import AddBookForm from "../components/AddBookForm";

const AddBookPage = () => {
  const context = useContext(BookContext);
  const navigate = useNavigate();

  if (!context) {
    throw new Error(
      "A página AddBook deve ser usada dentro de um BookProvider."
    );
  }

  const { addBook } = context;

  const handleSuccess = () => {
    navigate("/");
  };

  return (
    <div>
      <AddBookForm addBook={addBook} onSuccess={handleSuccess} />
    </div>
  );
};

export default AddBookPage;
