import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { GlobalContext } from "../context/GlobalContext";

export default function Navbar() {
  const { searchValue, setSearchValue, handleSearch } =
    useContext(GlobalContext);

  return (
    <div className="flex items-center justify-between container mx-auto flex-col lg:flex-row gap-5 lg:gap-0 ">
      <NavLink to={"/"} className="font-extrabold italic line-through">
        FOOD RECIPE
      </NavLink>
      <form onSubmit={handleSearch}>
        <input
          className="text-black px-5 font-mono text-lg py-2 bg-white/75 outline-none shadow-lg shadow-red-100 focus:shadow-red-200 rounded-full"
          type="text"
          placeholder="Enter your recipe..."
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
      </form>
      <ul className="flex gap-3">
        <li>
          <NavLink
            className="font-mono font-bold text-black hover:text-gray-700 duration-300"
            to={"/"}
          >
            Back
          </NavLink>
        </li>
        <li>
          <NavLink
            className="font-mono font-bold text-black hover:text-gray-700 duration-300"
            to={"/favourites"}
          >
            Favourites
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
