import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("favorites")) 
        if (stored) setFavorites(stored)
    },[])

    useEffect(() => {
        localStorage.setItem("favorites",JSON.stringify(favorites))
    },[favorites])

    const addFavorite = (movie) => {
        if (!favorites.find((fav)=> fav.imdbID === movie.imdbID)) {
            setFavorites([...favorites,movie])
        }
    }

    const removeFromFavorites = (id)=>{
      setFavorites(favorites.filter((fav)=>fav.imdbID !== id))
    }
    return(
        <FavoritesContext.Provider value={{ favorites,addFavorite,removeFromFavorites}}>
         {children}
        </FavoritesContext.Provider>
    )
}