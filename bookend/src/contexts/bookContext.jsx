import React, { useState } from "react";

export const BooksContext = React.createContext(null);

const BooksContextProvider = (props) => {
  const [favorites, setFavorites] = useState( [] )

  const addToFavorites = (book) => {
    let newFavorites = [];
    if (!favorites.includes(book._id)){
      newFavorites = [...favorites, book._id];
    }
    else{
      newFavorites = [...favorites];
    }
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
