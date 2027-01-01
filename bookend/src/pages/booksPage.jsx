import Book from '../components/Book';
import AddBookForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getBooks, addBook, deleteBook, updateBook } from "../api/book-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import AddToFavouritesIcon from '../components/AddToFavourites';


function BooksPage() {
  const [bookState, setBookState] = useState({ books: [] });
  useEffect(() => {
    getBooks().then(books => {
      setBookState({ books: books });
    });
  }, []);
  
  const [formState, setFormState] = useState({
    title: "",
    author: "",
    published: "",
	genres:[],
    rating: "",
	started:"",
	finished:""
  });
  //console.log(formState);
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
  const formChangeHandler = (event) => {
    let form = { ...formState };
    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "author":
        form.author = event.target.value;
        break;
      case "published":
        form.published = event.target.value;
        break;
	  case "genres":
        if (event.target.checked) {
			form.genres = [...form.genres, event.target.value];
		} else {
        form.genres = form.genres.filter(
            genre => genre !== event.target.value
        );
		}
        break;
      case "rating":
        form.rating = event.target.value;
        break;
	case "started":
		form.started = event.target.value;
		break;
	case "finished":
		form.finished = event.target.value;
		break;
      default:
        form = formState;
    }
    setFormState(form);
  }
  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const books = bookState.books ? [...bookState.books] : [];
    const form = { ...formState };
    const newBook = await addBook(form);
    books.push(newBook);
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
          {bookState.books.map((book, index) => (
		  <>
            <Book
              title={book.title}
              author={book.author}
              published={book.published}
              description={book.description}
			  genres={book.genres}
              rating={book.rating}
              key={book._id}
              markDone={() => doneHandler(index)}
              deleteBook={() => deleteHandler(index)}
			  favouriteBook={true}
			  book={book}
            />
			</>
          ))}
        </Grid>

      </Container>
      {/* End Book Card Grid */}
      {/* Footer - Add Book Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddBookForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}
    </>
  );
}
export default BooksPage;