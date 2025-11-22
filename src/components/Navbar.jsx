import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => setMobileDrawerOpen((prev) => !prev);

  const handleScroll = (href) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setMobileDrawerOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg border-b border-neutral-700/80 py-3 bg-neutral-900/50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <img className="h-10 w-10 mr-2" src={logo} alt="Logo" />
          <span className="text-xl tracking-tight font-semibold text-white">VirtualR</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex ml-14 space-x-12 text-white">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleScroll(item.href)}
                className="hover:text-orange-500 transition"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href="#"
            className="py-2 px-4 border border-neutral-500 rounded-md hover:border-orange-600 transition text-white"
          >
            Sign In
          </a>
          <a
            href="#"
            className="py-2 px-4 rounded-md bg-gradient-to-r from-orange-500 to-orange-800 hover:opacity-90 transition text-white"
          >
            Create an account
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleNavbar} className="lg:hidden text-white">
          {mobileDrawerOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden absolute top-[100%] left-0 w-full bg-neutral-900 text-center overflow-hidden transition-all duration-300 ${
          mobileDrawerOpen ? "max-h-[400px] py-8" : "max-h-0 py-0"
        }`}
      >
        <ul className="space-y-6 text-lg text-white">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                onClick={() => handleScroll(item.href)}
                className="hover:text-orange-500 transition"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center space-y-4 mt-8">
          <a
            href="#"
            className="py-2 px-4 border border-neutral-500 rounded-md w-40 hover:border-orange-600 transition text-white"
          >
            Sign In
          </a>
          <a
            href="#"
            className="py-2 px-4 rounded-md w-40 bg-gradient-to-r from-orange-500 to-orange-800 hover:opacity-90 transition text-white"
          >
            Create an account
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
