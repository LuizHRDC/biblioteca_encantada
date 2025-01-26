import { useState, useEffect } from "react";
import {
  FormContainer,
  Info,
  Label,
  Input,
  TextArea,
  SubmitButton,
} from "./AddBook/styles";

interface AddBookFormProps {
  addBook: (book: {
    id: number;
    title: string;
    author: string;
    description: string;
    year: number;
    genre: string;
    registrationDate: string;
  }) => void;
  onSuccess: () => void;
}

const AddBookForm = ({ addBook, onSuccess }: AddBookFormProps) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState(0);
  const [genre, setGenre] = useState("");
  const [generatedId, setGeneratedId] = useState<number | null>(null);
  const [registrationDate, setRegistrationDate] = useState<number | null>(null);

  useEffect(() => {
    setGeneratedId(Date.now());
    setRegistrationDate(Date.now());
  }, []);

  const currentYear = new Date().getFullYear();

  const handleAddBook = () => {
    if (!title || !author) {
      alert("Título e Autor são obrigatórios!");
      return;
    }

    if (year > currentYear) {
      alert("O ano de publicação não pode ser no futuro.");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      description,
      year,
      genre,
      registrationDate: new Date().toISOString(),
    };

    addBook(newBook);

    setTitle("");
    setAuthor("");
    setDescription("");
    setYear(0);
    setGenre("");

    onSuccess();
  };

  return (
    <FormContainer>
      <h2>Adicionar Livro</h2>
      {generatedId && <Info>ID: {generatedId}</Info>}
      {registrationDate && (
        <Info>
          Data de Cadastro:{" "}
          {new Date(registrationDate).toLocaleDateString("pt-BR")}
        </Info>
      )}
      <form>
        <Label>Título:</Label>
        <Input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Label>Autor:</Label>
        <Input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <Label>Ano de Publicação:</Label>
        <Input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        />
        <Label>Gênero:</Label>
        <Input
          type="text"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <Label>Descrição:</Label>
        <TextArea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></TextArea>
        <SubmitButton type="button" onClick={handleAddBook}>
          Adicionar Livro
        </SubmitButton>
      </form>
    </FormContainer>
  );
};

export default AddBookForm;
