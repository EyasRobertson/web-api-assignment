import { useContext, useState, useEffect } from 'react';
import { BooksContext } from "../contexts/bookContext";
import { getFavourites } from "../api/book-api";
import Book from '../components/Book';
import removeFromFavourites from "../contexts/bookContext.jsx";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import RemoveFromFavoritesIcon from '../components/RemoveFromFavourites';

function FavoriteBooksPage() {
	const [bookState, setBookState] = useState({ books: [] });
	useEffect(() => {
    getFavourites().then(books => {
		console.log(books);
      setBookState({ books: books });
    });
  }, []);
  const {favorites: bookIds } = useContext(BooksContext);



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
          {bookState.books.map((book) => (
		  <>
            <Book
              title={book.title}
              author={book.author}
              published={book.published}
              description={book.description}
			  genres={book.genres}
              rating={book.rating}
			  removeFavourite={() => removeFromFavourites(book)}
			  book={book}
              key={book._id}
            />

			</>
          ))}
        </Grid>

      </Container>
      {/* End Book Card Grid */}
	</>
  );
};

export default FavoriteBooksPage;

