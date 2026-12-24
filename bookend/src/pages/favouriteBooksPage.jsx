import { useContext, useState, useEffect } from 'react';
import { BooksContext } from "../contexts/bookContext";
import { getBooks } from "../api/book-api";
import Book from '../components/Book';
import RemoveFromFavorites from "../components/RemoveFromFavourites";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import RemoveFromFavoritesIcon from '../components/RemoveFromFavourites';

function FavoriteBooksPage() {
	const [bookState, setBookState] = useState({ books: [] });
	useEffect(() => {
    getBooks().then(books => {
      setBookState({ books: books });
    });
  }, []);
  const {favorites: bookIds } = useContext(BooksContext);

  
const doneHandler = (bookIndex) => {
    const books = [...bookState.books];
    books[bookIndex].done = !books[bookIndex].done;
    updateBook(books[bookIndex]);
    setBookState({ books });
  }
  const deleteHandler = (bookIndex) => {
    const books = [...bookState.books];
    const id = books[bookIndex]._id;
    books.splice(bookIndex, 1);
    deleteBook(id);
    setBookState({ books });
  }


  return (
    <>
      {/* Book Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {bookState.books.filter(book => bookIds.includes(book._id)).map((book, index) => (
		  <>
            <Book
              title={book.title}
              author={book.author}
              published={book.published}
              description={book.description}
              rating={book.rating}
              key={book._id}
              markDone={() => doneHandler(index)}
              deleteBook={() => deleteHandler(index)}
            />
			
			<RemoveFromFavorites book={book} />
			</>
          ))}
        </Grid>

      </Container>
      {/* End Book Card Grid */}
	</>
  );
};

export default FavoriteBooksPage;

