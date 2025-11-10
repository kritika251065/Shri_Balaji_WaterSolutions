import './Hero.css';
import React, { useState } from 'react';
import Navbar from './navbar_contact';
import { Link } from "react-router-dom";

const Main = () => {
    const [isOpen, setIsOpen] = useState(false);  // mobile menu state
    return (
        <div>
            <Navbar />
        <div className="menu">
            <nav className="menu-nav">
                <h1 className="menu-logo-image">
                    <a href="/">
                    <img
                        src="/images/logo_shribalaji.jpg"
                        alt="logo-image"
                    />
                    </a>
                </h1>
                {!isOpen && (
                <ul className="menu-links-desktop">
                    <li>
                        <Link to="/services">Services</Link>
                    </li>
                    <li>
                        <Link to="/company">Company</Link>
                    </li>
                    <li>
                        <button onClick={openOnClick}>
                        <Link to="/products">Products</Link>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67"/>
                        </svg>
                        <span>
                            <ul>
                                Home Water Solutions
                                <li>Carbon Filter</li>    
                                <li>Industrial and Commercial RO</li>    
                                
                                   
                            </ul>
                        </span>
                        </button>
                    </li>
                </ul>
                )}
                {/* Menu for desktop */}
                {!isOpen && (
                <ul className="menu-links-desktop">
                    <li>
                        <Link to="/search">Search</Link>
                    </li>
                    <li>
                        <Link to="/cart">Cart</Link>
                    </li>
                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>
                </ul>
                )}

                {/* Hamburger (mobile only) */}
                <button 
                onClick={() => setIsOpen(!isOpen)}
                className="ham-button">
                    <svg
                    className="ham-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    >
                        {isOpen ? (
                            <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </nav>
            </div>
            {/* Mobile menu */}
            {isOpen && (
                <div className="mobile-menu">
                    <ul className="mobile-menu-links">
                        <li>
                            <Link to="/search">Search</Link>
                        </li>
                        <li>
                            <Link to="/services">Services</Link>
                            
                        </li>
                        <li>
                            <Link to="/cart">Cart</Link>
                        </li>
                        <li>
                            <Link to="/profile">
                                Profile
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Main;
