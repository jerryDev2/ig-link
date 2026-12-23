import React from 'react'
import Home from './pages/Home'
import VoteWithInstagram from './pages/VoteWithInstagram'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import VoteWithGmail from './pages/VoteWithGmail';
import VoteNotification from './components/VoteNotification';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vote-with-instagram" element={<VoteWithInstagram />} />
          <Route path="/vote-with-gmail" element={<VoteWithGmail />} />
          <Route path='/admin-login' element={<AdminLogin/>}/>
          <Route path='/adminbnhsy' element={<Admin/>}/>
        </Routes>
        <VoteNotification/>
      </BrowserRouter>
    </div>
  );
}

export default App