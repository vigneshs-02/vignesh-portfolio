import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import logo from "../assets/vs-logo.png";

const navLinks = ["Home", "About", "Skills", "Projects", "Education"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-[6%] bg-background/90 backdrop-blur-md border-b border-border transition-shadow duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <Link to="home" smooth duration={600} className="font-playfair text-xl font-bold text-heading cursor-pointer">
       Vignesh<span className="text-primary">.</span>
       {/*<img src={logo} alt="Vignesh." />*/}
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link}
            to={link.toLowerCase()}
            smooth
            duration={600}
            spy
            activeClass="!text-primary"
            className="font-dm text-sm text-body hover:text-primary transition-colors duration-200 cursor-pointer"
          >
            {link}
          </Link>
        ))}
      </div>

      <div className="hidden md:block">
        <Link
          to="contact"
          smooth
          duration={600}
          className="font-dm text-sm bg-navy text-primary-foreground px-5 py-2 rounded-full hover:bg-navy-dark transition-all duration-200 cursor-pointer"
        >
          Contact Me
        </Link>
      </div>

      <button
        className="md:hidden text-heading"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-[68px] left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border overflow-hidden md:hidden"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  to={link.toLowerCase()}
                  smooth
                  duration={600}
                  className="font-dm text-sm text-body hover:text-primary transition-colors cursor-pointer"
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </Link>
              ))}
              <Link
                to="contact"
                smooth
                duration={600}
                className="font-dm text-sm bg-navy text-primary-foreground px-5 py-2 rounded-full cursor-pointer"
                onClick={() => setMobileOpen(false)}
              >
                Contact Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
