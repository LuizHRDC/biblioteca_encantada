import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import {
  Container,
  Title,
  InfoContainer,
  Info,
  InfoLabel,
  InfoValue,
  Description,
  Button,
} from "./styles";

const useBookContext = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error(
      "useBookContext deve ser usado dentro de um BookContext.Provider"
    );
  }
  return context;
};

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { books } = useBookContext();
  const navigate = useNavigate();

  const book = books.find((book) => book.id === Number(id));

  if (!book) {
    return <h2>Livro não encontrado</h2>;
  }

  return (
    <Container>
      <Title>{book.title}</Title>
      <InfoContainer>
        <Info>
          <InfoLabel>ID: </InfoLabel>
          <InfoValue>{book.id}</InfoValue>
        </Info>
        <Info>
          <InfoLabel>Autor: </InfoLabel>
          <InfoValue>{book.author}</InfoValue>
        </Info>
        <Info>
          <InfoLabel>Ano de publicação: </InfoLabel>
          <InfoValue>{book.year}</InfoValue>
        </Info>
        <Info>
          <InfoLabel>Data de Cadastro: </InfoLabel>
          <InfoValue>
            {new Date(book.registrationDate).toLocaleDateString()}
          </InfoValue>
        </Info>
        <Info>
          <InfoLabel>Gênero: </InfoLabel>
          <InfoValue>{book.genre}</InfoValue>
        </Info>
        <Description>
          <strong>Descrição: </strong> {book.description}
        </Description>
      </InfoContainer>
      <Button onClick={() => navigate("/")}>Voltar para Home</Button>
    </Container>
  );
};

export default BookDetails;
