
import React from "react";
import "../style/side.css";
export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="title">Categories</h2>
      <ul className="menu">
        <li><a href="#sports" className="link">Sports</a></li>
        <li><a href="#business" className="link">Business</a></li>
        <li><a href="#tech" className="link">Tech</a></li>
        <li><a href="#health" className="link">Health</a></li>
      </ul>
    </aside>
  );
};