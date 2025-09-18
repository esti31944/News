import { useState } from 'react'
import './App.css'
import { Header } from './components/header'
import { Sidebar } from './components/side'
import { ContentCard } from './components/content'

import { About } from './components/about'
import { Article } from './components/article'
import { Trending } from './components/trending'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", width: "100%" }}>
        <Header />
        <div style={{ display: "flex", flex: 1, width: "100%" }}>
          <Sidebar />
          
          <main className="main" style={{ flex: 1, padding: "20px" }}>
            <Routes>
              <Route path="/" element={<ContentCard />} />
              <Route path="/about" element={<About />} />
              <Route path="/article" element={<Article />} />
              <Route path="/trending" element={<Trending />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App
