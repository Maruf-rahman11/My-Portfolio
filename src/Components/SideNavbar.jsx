import { useState, useEffect } from "react";
import { FaHome, FaTools, FaProjectDiagram, FaEnvelope, FaUser } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

const SideNavbar = () => {
  const menu = [
    { id: "home", icon: <FaHome />, label: "Home" },
    { id: "skills", icon: <FaTools />, label: "Skills" },
    { id: "projects", icon: <FaProjectDiagram />, label: "Projects" },
    { id: "contact", icon: <FaEnvelope />, label: "Contact" },
    { id: "about", icon: <FaUser />, label: "About" },
  ];

  const [hovered, setHovered] = useState(null);
  const [active, setActive] = useState("home");

  const scrollToSection = (id) => {
    setActive(id); // ✅ instantly set active when clicked
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 🧭 Detect active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      let current = active;
      menu.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          // Check if the section is visible in viewport
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = item.id;
          }
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menu]);

  return (
    <div>
      {/* Sidebar for md+ screens */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 bg-[#111111] shadow-xl rounded-full flex-col justify-between py-6 items-center w-16 h-[380px] z-50 transition-all">
        {menu.map((item) => (
          <div
            key={item.id}
            className="relative group flex items-center"
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Button */}
            <button
              onClick={() => scrollToSection(item.id)}
              className={`btn border-none text-2xl rounded-full transition-all duration-300 
                ${
                  active === item.id
                    ? "bg-white text-black"
                    : "bg-[#111111] text-white hover:bg-white hover:text-black"
                }`}
            >
              {item.icon}
            </button>

            {/* Label (appears on hover) */}
            <span
              className={`absolute right-20 bg-white text-black text-sm px-3 py-1 rounded-full transition-all duration-300 whitespace-nowrap ${
                hovered === item.id
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10 pointer-events-none"
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Top bar for small screens */}
      <div className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 bg-[#111111] shadow-xl rounded-full flex justify-center items-center gap-3 px-4 py-3 z-50">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`btn border-none text-xl rounded-full transition-all duration-300 
              ${
                active === item.id
                  ? "bg-white text-black"
                  : "bg-[#111111] text-white hover:bg-white hover:text-black"
              }`}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SideNavbar;
