import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          NewsIn
        </Link>
        <div>
          <Link to="/" className="mr-6 hover:underline">
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
