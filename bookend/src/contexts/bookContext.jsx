import React, { createContext, useState, useEffect } from "react";
import { getFavourites } from '../api/book-api';

export const BooksContext = React.createContext(null);

const BooksContextProvider = (props) => {
  const [favorites, setFavorites] = useState( [] )
  
  useEffect(() => {
		getFavorites().then(books => {
			setFavorites(books);
		})
  })

  const addToFavorites = (book) => {
    await addFavourite(book._id);
      newFavorites = [...favorites, book._id];

    setFavorites(newFavorites)
  };
  
    const removeFromFavorites = (book) => {
    setFavorites( favorites.filter(
      (mId) => mId !== book._id
    ) )
  };
  

  return (
    <BooksContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,		
      }}
    >
      {props.children}
    </BooksContext.Provider>
  );
};

export default BooksContextProvider;
