import { useState } from "react";
import { GlobalContext } from "./GlobalContext";
import { useNavigate } from "react-router-dom";

export default function GlobalState({ children }) {
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeItemDetails, setRecipeItemDetails] = useState(null);
  const [favourites, setFavourites] = useState([]);

  const navigate = useNavigate();

  async function handleSearch(event) {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchValue}`,
      );
      const data = await response.json();
      if (data?.data?.recipes) {
        setRecipeList(data?.data?.recipes);
        setLoading(false);
        setSearchValue("");
        navigate("/");
      }
    } catch (e) {
      console.log(e);
      setLoading(false);
      setSearchValue("");
    }
  }

  function moveToFavourites(currentRecipeItem) {
    const Favourites = [...favourites];
    let index = Favourites.findIndex(
      (item) => item.id === currentRecipeItem.id,
    );

    if (index == -1) {
      Favourites.push(currentRecipeItem);
    } else {
      Favourites.splice(index);
    }

    setFavourites(Favourites);
  }

  // console.log(recipeList);

  return (
    <GlobalContext.Provider
      value={{
        searchValue,
        setSearchValue,
        handleSearch,
        loading,
        recipeList,
        recipeItemDetails,
        setRecipeItemDetails,
        moveToFavourites,
        favourites,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
