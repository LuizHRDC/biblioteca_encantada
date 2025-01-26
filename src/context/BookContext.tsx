import { createContext, useState, ReactNode } from "react";

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  registrationDate: string;
  genre: string;
  description: string;
}

interface BookContextType {
  books: Book[];
  addBook: (book: Book) => void;
  editBook: (id: number, updatedBook: Partial<Book>) => void;
  deleteBook: (id: number) => void;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export { BookContext };

export const BookProvider = ({ children }: { children: ReactNode }) => {
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "O Guardião dos Ventos Eternos",
      author: "Isabella Calderoni",
      year: 1999,
      registrationDate: new Date().toISOString(),
      genre: "Fantasia",
      description:
        "Um livro onde o vento revela segredos antigos de um reino esquecido.",
    },
    {
      id: 2,
      title: "O Feiticeiro da Lua Minguante",
      author: "Miguel Santos",
      year: 2005,
      registrationDate: new Date().toISOString(),
      genre: "Aventura",
      description:
        "A busca de um feiticeiro para encontrar o poder da lua minguante antes que caia em mãos erradas.",
    },
    {
      id: 3,
      title: "Os Sonhos de Fumaça",
      author: "Lucas Olivieri",
      year: 2012,
      registrationDate: new Date().toISOString(),
      genre: "Mistério",
      description:
        "Uma história de mistério onde os sonhos se tornam a chave para a realidade.",
    },
    {
      id: 4,
      title: "As Crônicas do Último Guardião",
      author: "Renato dos Anjos",
      year: 2018,
      registrationDate: new Date().toISOString(),
      genre: "Fantasia épica",
      description:
        "O último guardião de uma cidade perdida luta para proteger o último segredo da humanidade.",
    },
    {
      id: 5,
      title: "Os Ecos do Tempo",
      author: "Miriam Viela",
      year: 2015,
      registrationDate: new Date().toISOString(),
      genre: "Sci-fi",
      description:
        "Uma história de viagem no tempo que conecta o passado, presente e futuro de maneira única.",
    },
    {
      id: 6,
      title: "A Floresta do Silêncio",
      author: "Eduardo Monteiro",
      year: 2009,
      registrationDate: new Date().toISOString(),
      genre: "Terror",
      description:
        "Em uma floresta amaldiçoada, os silêncios escondem segredos que ninguém deve descobrir.",
    },
    {
      id: 7,
      title: "O Arquivo das Almas Perdidas",
      author: "Verônica da Luz",
      year: 2020,
      registrationDate: new Date().toISOString(),
      genre: "Fantasia sombria",
      description:
        "Em um mundo onde as almas são capturadas e guardadas, um jovem desafia o sistema.",
    },
    {
      id: 8,
      title: "O Vendedor de Lembranças",
      author: "Paulo Robles",
      year: 2010,
      registrationDate: new Date().toISOString(),
      genre: "Drama psicológico",
      description:
        "A história de um homem que vende lembranças em um mercado misterioso e suas consequências.",
    },
  ]);

  const addBook = (book: Book) => {
    setBooks((prevBooks) => [...prevBooks, book]);
  };

  const editBook = (id: number, updatedBook: Partial<Book>) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === id ? { ...book, ...updatedBook } : book))
    );
  };

  const deleteBook = (id: number) =>
    setBooks((prev) => prev.filter((book) => book.id !== id));

  return (
    <BookContext.Provider value={{ books, addBook, editBook, deleteBook }}>
      {children}
    </BookContext.Provider>
  );
};
