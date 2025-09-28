import React from "react";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" },
];

const Nav = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-gray-100">
      {/* Left side - Logo */}
      <div className="text-xl font-bold">MyLogo</div>

      {/* Middle - Nav links */}
      <ul className="flex gap-6">
        {navLinks.map((nav) => (
          <li key={nav.id}>
            <a href={nav.path} className="hover:text-blue-600">
              {nav.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Right side - Button */}
      <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Sign Up
      </button>
    </nav>
  );
};

export default Nav;
