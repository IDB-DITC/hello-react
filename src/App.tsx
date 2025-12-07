import React from "react";
import { BrowserRouter, NavLink } from "react-router-dom";
import logo from "./logo.svg";
import "./App.css";
import AppRoutes from "./app-routes";

/**
 * Renders the main navigation for the application.
 */

const navLinkStyles = ({ isActive }: { isActive: boolean }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});
function MainNav(){
    return (
        <header>
            <h1>My Application</h1>
            <Navigation />
        </header>
    );
}

function Navigation() {
    return (
        <nav>
            <ul>
                <li>
                    <NavLink style={navLinkStyles} to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink style={navLinkStyles} to="/about">About</NavLink>
                </li>
                <li>
                    <NavLink style={navLinkStyles} to="/contact">Contact</NavLink>
                </li>
            </ul>
        </nav>
    );
}
function Footer() {
    return (
        <footer>
            <img src={logo} alt="Logo" width="200" />
        </footer>
    );
}

function App() {
    return (
        <BrowserRouter>
            <MainNav />
            {/*Implementing Routes for respective Path */}
            <AppRoutes />

            <Footer/>
        </BrowserRouter>
    );
}

export default App;