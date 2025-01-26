import { useState, useContext } from "react";
import { BookContext } from "../../context/BookContext";
import {
  Container,
  Title,
  SearchInput,
  BookItem,
  Button,
  BookGrid,
} from "./styles";
import { useNavigate } from "react-router-dom";

const BookSearch = () => {
  const navigate = useNavigate();
  const bookContext = useContext(BookContext);
  const [searchQuery, setSearchQuery] = useState<string>("");

  if (!bookContext) {
    return <p>Contexto de livros não encontrado</p>;
  }

  const { books } = bookContext;

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container>
      <Title>Pesquisar Livros</Title>
      <SearchInput
        type="text"
        placeholder="Pesquise por título ou autor"
        value={searchQuery}
        onChange={handleSearch}
      />
      <Button onClick={() => navigate("/")}>Voltar para Home</Button>
      <div>
        {filteredBooks.length === 0 ? (
          <p>Nenhum livro encontrado</p>
        ) : (
          <BookGrid>
            {filteredBooks.map((book) => (
              <BookItem key={book.id}>
                <h3>{book.title}</h3>
                <p>Autor: {book.author}</p>
                <p>Ano de publicação: {book.year}</p>
                <Button onClick={() => navigate(`/details/${book.id}`)}>
                  Ver Detalhes
                </Button>
              </BookItem>
            ))}
          </BookGrid>
        )}
      </div>
    </Container>
  );
};

export default BookSearch;
