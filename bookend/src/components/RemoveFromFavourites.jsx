import { useContext } from "react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { BooksContext } from "../contexts/bookContext";

const RemoveFromFavoritesIcon = ({ book }) => {
  const context = useContext(BooksContext);

  const handleRemoveFromFavorites = (e) => {
    e.preventDefault();
    context.removeFromFavourites(book);
  };
  return (
    <IconButton
      aria-label="remove from favorites"
      onClick={handleRemoveFromFavorites}
    >
      <DeleteIcon style={{color:"rgb(135,25,25)"}} fontSize="large" />
    </IconButton>
  );
};

export default RemoveFromFavoritesIcon;
