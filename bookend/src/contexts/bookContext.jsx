import React, { createContext, useState, useEffect } from "react";
import { getFavourites, addFavourite, removeFavourite } from '../api/book-api';

export const BooksContext = React.createContext(null);

const BooksContextProvider = (props) => {
  const [favorites, setFavorites] = useState( [] )
  
  useEffect(() => {
		getFavourites().then(books => {
			console.log(books);
			setFavorites(books);
		});
  },[]);

  const addToFavourites = async (book) => {
    await addFavourite(book._id);
    setFavorites([...favorites, book._id])
  };
  
    const removeFromFavourites = async(book) => {
		await removeFavourite(book._id);
		setFavorites( 
			favorites.filter(
				(mId) => mId !== book._id
			)
		)
  };
  

  return (
    <BooksContext.Provider
      value={{
        favorites,
        addToFavourites,
        removeFromFavourites,		
      }}
    >
      {props.children}
    </BooksContext.Provider>
  );
};

export default BooksContextProvider;
