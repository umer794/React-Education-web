import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Courses from "./Courses";
import Admissions from "./Admissions";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <div className="nav-inner">
            <h2 className="logo">EduSite</h2>
            <div className="links">
              <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
              <NavLink to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
              <NavLink to="/courses" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Courses</NavLink>
              <NavLink to="/admissions" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Admissions</NavLink>
              <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-container">
            <div>
              <h3>M. Umer Zaheer</h3>
              <p>Email: <a href="mailto:umer@example.com">umer@example.com</a></p>
            </div>
            <div className="footer-right">
              <p>© {new Date().getFullYear()} EduSite. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
