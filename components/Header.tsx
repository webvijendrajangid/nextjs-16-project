"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [courseOpen, setCourseOpen] = useState(false);

  const pathname = usePathname();

  const controlHeader = useCallback(() => {
    const currentScrollY = window.scrollY;
    if (currentScrollY <= 0) {
      setIsAtTop(true);
      setIsVisible(true);
    } else {
      setIsAtTop(false);
      if (currentScrollY > lastScrollY) setIsVisible(false);
      else setIsVisible(true);
    }
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", controlHeader);
    return () => window.removeEventListener("scroll", controlHeader);
  }, [controlHeader]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => {
    setMenuOpen(false);
    setCourseOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-red-950/40 
      bg-gradient-to-r from-gray-900/30 via-red-950/50 via-15% to-gray-900/30 to-60%
      ${isVisible ? "translate-y-0" : "-translate-y-full"} 
      ${isAtTop ? "bg-transparent" : "bg-black/70 backdrop-blur-md shadow"}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* Logo */}
        <div className="text-xl font-bold text-white">
          <Link href="/" onClick={closeMenu}>
            Logo
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-10 text-gray-300 font-medium">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === "/" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`transition-colors ${
              pathname === "/about" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            About
          </Link>

          {/* Dropdown Example */}
          <div className="relative group">
            <button
              className={`transition-colors ${
                pathname.startsWith("/courses")
                  ? "text-red-800 font-semibold"
                  : "hover:text-red-800"
              }`}
            >
              Our Courses
            </button>
            <div className="absolute left-0 mt-4 w-40 rounded-lg bg-gray-900/90 shadow-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 ease-in-out transform scale-95 group-hover:scale-100">
              <Link
                href="/courses"
                className={`block px-4 py-2 text-sm transition-colors ${
                  pathname === "/courses"
                    ? "text-red-800 font-semibold"
                    : "text-gray-400 hover:text-red-800"
                }`}
              >
                All Courses
              </Link>
              <Link
                href="/courses/basic-music"
                className={`block px-4 py-2 text-sm transition-colors ${
                  pathname === "/courses/basic-music"
                    ? "text-red-800 font-semibold"
                    : "text-gray-400 hover:text-red-800"
                }`}
              >
                Basic Music Theory
              </Link>
              <Link
                href="/courses/advanced-composition"
                className={`block px-4 py-2 text-sm transition-colors ${
                  pathname === "/courses/advanced-composition"
                    ? "text-red-800 font-semibold"
                    : "text-gray-400 hover:text-red-800"
                }`}
              >
                Advanced Composition
              </Link>
              <Link
                href="/courses/songwriting"
                className={`block px-4 py-2 text-sm transition-colors ${
                  pathname === "/courses/songwriting"
                    ? "text-red-800 font-semibold"
                    : "text-gray-400 hover:text-red-800"
                }`}
              >
                Songwriting
              </Link>
              <Link
                href="/courses/music-production"
                className={`block px-4 py-2 text-sm transition-colors ${
                  pathname === "/courses/music-production"
                    ? "text-red-800 font-semibold"
                    : "text-gray-400 hover:text-red-800"
                }`}
              >
                Music Production
              </Link>
            </div>
          </div>

          <Link
            href="/contactus"
            className={`transition-colors ${
              pathname === "/contactus" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-gray-400 hover:text-red-800 focus:outline-none"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        } bg-gray-900 backdrop-blur-md shadow`}
      >
        <nav className="flex flex-col px-6 py-4 space-y-4 text-gray-400 font-medium">
          <Link
            href="/"
            onClick={closeMenu}
            className={`transition-colors ${
              pathname === "/" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className={`transition-colors ${
              pathname === "/about" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            About
          </Link>

          {/* Dropdown for Our Courses */}
          <div className="flex flex-col">
            <button
              onClick={() => setCourseOpen((prev) => !prev)}
              className="flex justify-between items-center text-left hover:text-red-800 transition-colors"
            >
              <span className={`transition-colors ${
                pathname.startsWith("/courses")
                  ? "text-red-800 font-semibold"
                  : "hover:text-red-800"
              }`}>Our Courses</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 ml-2 transform transition-transform duration-300 ${
                  courseOpen ? "rotate-180" : "rotate-0"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                courseOpen ? "max-h-80 opacity-100 mt-2" : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex flex-col pl-4 bg-gray-800 rounded-lg">
                <Link
                  href="/courses"
                  onClick={closeMenu}
                  className={`block px-2 py-2 text-sm transition-colors ${
                    pathname === "/courses"
                      ? "text-red-800 font-semibold"
                      : "text-gray-400 hover:text-red-800"
                  }`}
                >
                  All Courses
                </Link>
                <Link
                  href="/courses"
                  onClick={closeMenu}
                  className={`block px-2 py-2 text-sm transition-colors ${
                    pathname === "/courses/basic-music"
                      ? "text-red-800 font-semibold"
                      : "text-gray-400 hover:text-red-800"
                  }`}
                >
                  Basic Music Theory
                </Link>
                <Link
                  href="/courses"
                  onClick={closeMenu}
                  className={`block px-2 py-2 text-sm transition-colors ${
                    pathname === "/courses/advanced-composition"
                      ? "text-red-800 font-semibold"
                      : "text-gray-400 hover:text-red-800"
                  }`}
                >
                  Advanced Composition
                </Link>
                <Link
                  href="/courses/songwriting"
                  onClick={closeMenu}
                  className={`block px-2 py-2 text-sm transition-colors ${
                    pathname === "/courses/songwriting"
                      ? "text-red-800 font-semibold"
                      : "text-gray-400 hover:text-red-800"
                  }`}
                >
                  Songwriting
                </Link>
                <Link
                  href="/courses/music-production"
                  onClick={closeMenu}
                  className={`block px-2 py-2 text-sm transition-colors ${
                    pathname === "/courses/music-production"
                      ? "text-red-800 font-semibold"
                      : "text-gray-400 hover:text-red-800"
                  }`}
                >
                  Music Production
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/contactus"
            onClick={closeMenu}
            className={`transition-colors ${
              pathname === "/contactus" ? "text-red-800 font-semibold" : "hover:text-red-800"
            }`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
