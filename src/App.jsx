import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";

import MovieDetail from "./components/MovieDetail";
import HeroSection from "./components/HeroSection";

import Movies from "./pages/Movies";
import SearchResults from "./pages/SearchResults";

import "./styles/App.css";

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements =
      document.querySelectorAll(".scroll-reveal");

    elements.forEach((el) =>
      observer.observe(el)
    );

    return () => {
      elements.forEach((el) =>
        observer.unobserve(el)
      );
    };
  }, []);

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <Home />
            </>
          }
        />

        <Route
          path="/browse"
          element={<Movies />}
        />

        <Route
          path="/search/:query"
          element={<SearchResults />}
        />

        <Route
          path="/movie/:id"
          element={<MovieDetail />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/blog"
          element={<Blog />}
        />

        <Route
          path="/careers"
          element={<Careers />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>
    </Router>
  );
};

export default App;