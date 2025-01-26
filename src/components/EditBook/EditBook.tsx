import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookContext } from "../../context/BookContext";
import {
  Container,
  Form,
  Title,
  InputGroup,
  Label,
  Input,
  Textarea,
  Button,
} from "./styles";

interface EditBookProps {
  bookId: string;
  onSave: () => void;
}

const EditBook: React.FC<EditBookProps> = ({ bookId, onSave }) => {
  const navigate = useNavigate();
  const context = useContext(BookContext);

  if (!context) {
    throw new Error("O BookContext deve ser usado dentro de um BookProvider.");
  }

  const { books, editBook } = context;

  const bookToEdit = books.find((book) => book.id === Number(bookId));

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState(0);
  const [genre, setGenre] = useState("");
  const [registrationDate, setRegistrationDate] = useState("");

  useEffect(() => {
    if (!bookToEdit) {
      alert("Livro não encontrado.");
      navigate("/");
    } else {
      setTitle(bookToEdit.title);
      setAuthor(bookToEdit.author);
      setDescription(bookToEdit.description);
      setYear(bookToEdit.year);
      setGenre(bookToEdit.genre);
      setRegistrationDate(
        new Date(bookToEdit.registrationDate).toLocaleDateString("pt-BR")
      );
    }
  }, [bookToEdit, navigate]);

  const handleSave = () => {
    if (bookToEdit) {
      editBook(Number(bookId), { title, author, description, year, genre });
      onSave();
      navigate("/");
    }
  };

  return (
    <Container>
      <Title>Editar Livro</Title>
      <Form>
        <InputGroup>
          <Label>ID: </Label>
          <Input type="text" value={bookToEdit?.id} disabled />
        </InputGroup>

        <InputGroup>
          <Label>Data de Cadastro: </Label>
          <Input type="text" value={registrationDate} disabled />
        </InputGroup>

        <InputGroup>
          <Label>Título: </Label>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <Label>Autor: </Label>
          <Input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <Label>Ano de Publicação: </Label>
          <Input
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          />
        </InputGroup>

        <InputGroup>
          <Label>Gênero: </Label>
          <Input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </InputGroup>

        <InputGroup>
          <Label>Descrição: </Label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </InputGroup>

        <Button type="button" onClick={handleSave}>
          Salvar
        </Button>
      </Form>
    </Container>
  );
};

export default EditBook;
