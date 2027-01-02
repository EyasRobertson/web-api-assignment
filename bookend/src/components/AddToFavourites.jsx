import { useContext } from "react";
import { BooksContext } from "../contexts/bookContext";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";

const AddToFavouritesIcon = ({ book }) => {
  const context = useContext(BooksContext);

  const handleAddToFavorites = (e) => {
    e.preventDefault();
    context.addToFavourites(book);
	console.log(book._id)
  };

  return (
    <IconButton aria-label="add to favorites" onClick={handleAddToFavorites}>
      <FavoriteIcon fontSize="large" style={{color:"rgb(255,90,35)"}}/>
    </IconButton>
  );
};

export default AddToFavouritesIcon;
