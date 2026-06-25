import React, { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";

import "../styles/Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Automatically close menu whenever route changes
  useEffect(() => {
    setOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/search/${encodeURIComponent(search)}`
    );

    setSearch("");
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" onClick={() => setOpen(false)}>
          <img
            src="/logos.png"
            alt="Watchtower"
          />
        </Link>
      </div>

      <div
        className={`menu ${
          open ? "active" : ""
        }`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
        >
          Home
        </Link>

        <Link
          to="/browse"
          onClick={() => setOpen(false)}
        >
          Browse
        </Link>

        <Link
          to="/about"
          onClick={() => setOpen(false)}
        >
          About
        </Link>

        <Link
          to="/blog"
          onClick={() => setOpen(false)}
        >
          Blog
        </Link>

        <Link
          to="/careers"
          onClick={() => setOpen(false)}
        >
          Careers
        </Link>

        <Link
          to="/contact"
          onClick={() => setOpen(false)}
        >
          Contact
        </Link>

        <form
          className="search-form"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button type="submit">
            <FaSearch />
          </button>
        </form>
      </div>

      <div
        className="hamburger"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;