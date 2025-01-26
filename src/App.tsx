import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddBookPage from "./pages/AddBookPage";
import EditBookPage from "./pages/EditBookPage";
import DetailsPage from "./pages/DetailsPage";
import { BookProvider } from "./context/BookContext";
import BookSearch from "./components/BookSearch/BookSearch";

export function App() {
  return (
    <BookProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddBookPage />} />
          <Route path="/edit/:id" element={<EditBookPage />} />
          <Route path="/details/:id" element={<DetailsPage />} />
          <Route path="/search" element={<BookSearch />} />
        </Routes>
      </Router>
    </BookProvider>
  );
}
