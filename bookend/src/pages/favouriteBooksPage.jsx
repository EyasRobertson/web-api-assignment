import { useContext, useState, useEffect } from 'react';
import { BooksContext } from "../contexts/bookContext";
import { getFavourites } from "../api/book-api";
import Book from '../components/Book';
import RemoveFromFavorites from "../components/RemoveFromFavourites";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import RemoveFromFavoritesIcon from '../components/RemoveFromFavourites';

function FavoriteBooksPage() {
	const [bookState, setBookState] = useState({ books: [] });
	useEffect(() => {
    getFavourites().then(books => {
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
          {bookState.books.map((book, index) => (
		  <>
            <Book
              title={book.title}
              author={book.author}
              published={book.published}
              description={book.description}
			  genres={book.genres}
              rating={book.rating}
			  removeFavourite={true}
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

