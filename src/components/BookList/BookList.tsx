import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Title,
  AddButton,
  SearchButton,
  BookGrid,
  BookItem,
  Button,
} from "./styles";

const BookList = () => {
  const { books, deleteBook } = useContext(BookContext)!;
  const navigate = useNavigate();

  const handleDelete = (id: number) => {
    if (window.confirm("Tem certeza de que deseja excluir este livro?")) {
      deleteBook(id);
    }
  };

  return (
    <Container>
      <Title>Biblioteca Encantada</Title>
      <div>
        <AddButton onClick={() => navigate("/add")}>Adicionar Livro</AddButton>
        <SearchButton onClick={() => navigate("/search")}>
          Pesquisar Livros
        </SearchButton>{" "}
      </div>
      {books.length === 0 ? (
        <p>Sem livros cadastrados</p>
      ) : (
        <BookGrid>
          {books.map((book) => (
            <BookItem key={book.id}>
              <h3>{book.title}</h3>
              <p>Autor: {book.author}</p>
              <p>Ano de publicação: {book.year}</p>
              <Button onClick={() => navigate(`/details/${book.id}`)}>
                Ver Detalhes
              </Button>
              <Button onClick={() => navigate(`/edit/${book.id}`)}>
                Editar
              </Button>
              <Button onClick={() => handleDelete(book.id)}>Excluir</Button>
            </BookItem>
          ))}
        </BookGrid>
      )}
    </Container>
  );
};

export default BookList;
