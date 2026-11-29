import { useState, ViewTransition } from 'react';
import photo from './assets/photo.jpg';
import './App.css';
import Profile from './components/Profile.jsx';
import Works from './components/Works.jsx';
import Contact from './components/Contact.jsx';
import { BrowserRouter , Routes, Route, NavLink } from 'react-router';
function App() {
  return (
    <>
    <BrowserRouter>
      <header>
        <h1>My Resume</h1>
        <img src={photo} alt="Profile Picture" />
        
        <nav>
          <div className="nav-inner">
            <NavLink  to="/">Profile</NavLink>
            <NavLink  to="/works">Works</NavLink>
            <NavLink  to="/contact">Contact</NavLink>
          </div>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ViewTransition><Profile /></ViewTransition>} />
          <Route path="/works" element={<ViewTransition><Works /></ViewTransition>} />
          <Route path="/contact" element={<ViewTransition><Contact /></ViewTransition>} />
        </Routes>
      </main>
    </BrowserRouter>
    </>
  )
}

export default App
