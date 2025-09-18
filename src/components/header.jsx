
import React from "react";
import '../style/header.css'
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">News Site</h1>
      <nav>
      <ul className="nav-list">
          <li><Link to="/" className="link">Home</Link></li>
          <li><Link to="/about" className="link">About</Link></li>
          <li><Link to="/article" className="link">Article</Link></li>
          <li><Link to="/trending" className="link">Trending</Link></li>
        </ul>
      </nav>
    </header>
  );
};
