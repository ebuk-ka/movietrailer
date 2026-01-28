import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white shadow-md">
      <Link to="/" className="text-2xl font-bold text-red-600" ali>
        MovieTrailer
      </Link>

      <div className="flex gap-4">
        <Link to="/" className="hover:text-red-500">Home</Link>
        <Link to="/favourites" className="hover:text-red-500">Favourites</Link>
      </div>
    </nav>
  );
}

export default NavBar;
