import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import logo from "../assets/s.png";

const Navbar = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navRef = useRef(null);
  const logoRef = useRef(null);
  const desktopMenuRefs = useRef([]);

  const navItems = ["home", "about", "skills", "education", "projects", "contact"];

  /* ================= SCROLL ================= */
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= GSAP (DESKTOP ONLY) ================= */
  useEffect(() => {
    if (window.innerWidth < 768) return;

    const tl = gsap.timeline();
    tl.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
      .fromTo(
        logoRef.current,
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.5"
      )
      .fromTo(
        desktopMenuRefs.current,
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.3"
      );
  }, []);

  /* ================= MENU CLICK ================= */
  const handleMenuClick = (item) => {
    setIsMenuOpen(false);

    setTimeout(() => {
      scrollToSection(item);
    }, 200);

    if (window.innerWidth >= 768) {
      const el = desktopMenuRefs.current.find(
        (e) => e?.textContent.toLowerCase() === item
      );
      if (el) {
        gsap.to(el, {
          scale: 1.1,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
        });
      }
    }
  };

  /* ================= MOBILE MENU ANIMATION ================= */
  const menuVariants = {
    closed: {
      opacity: 0,
      scaleY: 0,
      transformOrigin: "top",
    },
    open: {
      opacity: 1,
      scaleY: 1,
      transformOrigin: "top",
    },
  };

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 z-30 origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* Navbar */}
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-900/70 backdrop-blur-md border-b border-purple-500/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-0">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div ref={logoRef} className="z-50 cursor-pointer">
              <img
                src={logo}
                alt="logo"
                className="h-10 w-10"
                onClick={() => scrollToSection("home")}
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item}
                  ref={(el) => (desktopMenuRefs.current[i] = el)}
                  onClick={() => handleMenuClick(item)}
                  className={`capitalize relative ${
                    activeSection === item
                      ? "text-purple-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden z-[1000] p-2 rounded-lg bg-gray-900/70 border border-purple-500/30"
            >
              {isMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-md md:hidden z-[999]"
              >
                <div className="px-4 py-3 space-y-2">
                  {navItems.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleMenuClick(item)}
                      className={`block w-full text-left px-4 py-3 rounded-md capitalize ${
                        activeSection === item
                          ? "text-purple-400 bg-gray-800"
                          : "text-gray-300 hover:bg-gray-800/50"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
