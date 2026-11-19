import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about" },
  { name: "Services", id: "services" },
  { name: "Business Segments", id: "business-segments" },
  { name: "Expertise", id: "expertise" },
  { name: "Projects", id: "projects" },
  { name: "Contact Us", id: "contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "home";

      navigation.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && window.scrollY >= section.offsetTop - 150) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id) => {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Company Logo / Name */}
        <button
          onClick={() => handleNavigation("home")}
          className="flex items-center"
        >
          <img
            src="/Assets/images/Echelon-logo.png"
            alt="Echelon CAE Services Pvt. Ltd."
            className="h-12 w-auto object-contain"
          />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`text-sm font-medium transition ${
                activeSection === item.id
                  ? "text-[#2454a3] font-bold"
                  : "text-gray-700 hover:text-[#2454a3]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#102748] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className="text-left text-sm font-medium text-gray-700 transition hover:text-[#2454a3]"
              >
                {item.name}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
