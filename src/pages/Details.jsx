import React, { useContext, useEffect } from "react";
import { GlobalContext } from "../context/GlobalContext";
import { useParams } from "react-router-dom";
import Favourites from "./Favourites";

const Details = () => {
  const { id } = useParams();

  const {
    recipeItemDetails,
    setRecipeItemDetails,
    moveToFavourites,
    favourites,
  } = useContext(GlobalContext);

  useEffect(() => {
    async function getRecipeDetailsData() {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`,
      );
      const data = await response.json();

      if (data?.data?.recipe) {
        setRecipeItemDetails(data?.data?.recipe);
      }

      // console.log(data);
    }
    getRecipeDetailsData();
  }, []);

  console.log(recipeItemDetails);

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="row-start-2 lg:row-start-auto">
        <div className="h-96 overflow-hidden rounded-xl group">
          <img
            src={recipeItemDetails?.image_url}
            alt="recipe-item-image"
            className="w-full h-full object-cover block group-hover:scale-105 duration-300"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-sm text-cyan-700 font-medium">
          {recipeItemDetails?.publisher}
        </span>
        <h3 className="font-bold text-2xl truncate text-black">
          {recipeItemDetails?.title}
        </h3>
        <div>
          <button
            onClick={() => moveToFavourites(recipeItemDetails)}
            className="p-3 px-8 rounded-lg text-sm uppercase font-medium tracking-wider mt-3 inline-block shadow-md bg-black text-white cursor-pointer"
          >
            {favourites &&
            favourites.length > 0 &&
            favourites.findIndex((item) => item.id === recipeItemDetails?.id) !==
              -1
              ? "🤍 Remove from favourites"
              : "🤍 Save to favourites"}
          </button>
        </div>
        <div>
          <span className="text-2xl font-semibold text-cyan-700 font-mono underline">
            Ingredients for this Recipe:
          </span>
          <ul className="flex flex-col gap-3">
            {recipeItemDetails?.ingredients.map((ingredient) => (
              <li>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.quantity} {ingredient.unit}
                </span>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Details;
