import ReactDOM from 'react-dom';
import React, { useState } from 'react';

import './App.css'

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);  // mobile menu state

  return (
    <main> 
      {/* Top contact/social navbar */}
      <nav className="bg-white text-black fixed top-0 left-0 w-full z-50 shadow">
        <div className="hidden md:flex items-center justify-between px-6 py-2">
          {/* Left side: contact info */}
          <div className="space-x-8 flex no-underline hover:no-underline">
            <ul className="space-x-8 flex cursor-pointer">
              <li className="space-x-2 flex">
                <a
                  href="tel:78460174953" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 transform transition-transform duration-200 hover:scale-110"
                >
                  <i className="bi bi-telephone-fill text-sm"></i>
                  <span className="font-medium hover:text-gray-400">
                    78460174953
                  </span>
                </a>
                <a href="tel:7388828444" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 transform transition-transform duration-200 hover:scale-110"
                >
                  <i className="bi bi-telephone-fill text-sm"></i>
                  <span className="font-medium hover:text-gray-400">
                    7388828444
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:surbhitsaxena007@gmail.com"
                  className="inline-flex items-center space-x-1 transform transition-transform duration-200 hover:scale-110"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-envelope-at-fill text-sm"></i>
                  <span className="font-medium hover:text-gray-400">
                    surbhitsaxena007@gmail.com
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right side: social links */}
          <div className="ml-auto flex items-center space-x-8">
            <ul className="hidden md:flex space-x-8 text-black font-medium">
              {/* Instagram */}
              <li>
                <a href="#instagram"
                  className="relative group text-lg flex justify-center items-center shadow-lg cursor-pointer transition-transform hover:scale-110"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 text-black bg-white text-sm py-1 px-2 shadow opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:pointer-events-auto tooltip">
                    Instagram
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="1.2em"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"></path>
                  </svg>
                </a>
              </li>

              {/* Facebook */}
              <li>
                <a
                  href="#facebook"
                  className="relative group text-lg flex justify-center items-center shadow-lg cursor-pointer transition-transform hover:scale-110"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 text-black bg-white text-sm py-1 px-2 shadow opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:pointer-events-auto tooltip">
                    Facebook
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="1.2em"
                    fill="currentColor"
                    className="bi bi-facebook"
                    viewBox="0 0 16 16"
                  >
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      
      
      {/* Banner Section */}
      <section className="relative">
        <img src="/images/water.jpg" alt="Banner"
          className="w-screen h-[70vh] object-cover image-class"
        />

        {/* Navbar over banner */}
        <nav className="absolute bg-opacity-100 top-4 w-full px-6 md:px-8 flex items-center justify-between z-50">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <a href="/">
              <img
                src="/images/logo_shribalaji.jpg"
                alt="logo"
                className="w-[180px] h-[50px]"
              />
            </a>
          </h1>

          {/* Menu for desktop */}
          <ul className="hidden md:flex space-x-8 text-black font-medium">
            <li>
              <a href="#search" className="hover:text-gray-600">
                Search
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-gray-600">
                Services
              </a>
            </li>
            <li>
              <a href="#Cart" className="hover:text-gray-600">
                Cart
              </a>
            </li>
            <li>
              <a href="#profile" className="hover:text-gray-600">
                Profile
              </a>
            </li>
          </ul>

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-4 text-black focus:outline-none hover:text-gray-400 md:hidden"
          >
            <svg
              className="w-6 h-6"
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

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-white px-6 overflow-hidden justify-between transition-all duration-300 ease-in-out">
            <ul className="flex flex-col space-y-4 text-black font-medium py-4">
              <li>
                <a href="#home" className="hover:text-gray-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gray-400">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gray-400">
                  Services
                </a>
              </li>
              <li>
                <a href="#profile" className="hover:text-gray-400">
                  Profile
                </a>
              </li>
            </ul>
          </div>
        )}

        {/* Overlay content */}
        <div className="absolute inset-0 bg-opacity-40 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-semibold text-black">Welcome</h2>
          <p className="mt-2 text-black">
            This is the main page content. It starts below the fixed navbar.
          </p>
        </div>
      </section>
    </main>
 )
}
export default Home
