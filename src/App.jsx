import React from 'react'
import Home from './pages/Home'
import VoteWithInstagram from './pages/VoteWithInstagram'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import VoteWithGmail from './pages/VoteWithGmail';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vote-with-instagram" element={<VoteWithInstagram />} />
          <Route path="/vote-with-gmail" element={<VoteWithGmail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App