import { Link, useLocation } from "react-router-dom";
import { Menu, Truck, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Trang chủ", href: "/" },
    { name: "Danh mục", href: "/categories" },
    { name: "Về chúng tôi", href: "/about" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-white py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-orange-700 transition">
              <Truck size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">Tuấn Phương Đào</h1>
              <p className="text-xs text-orange-600 font-medium uppercase tracking-wider">Vật Liệu Xây Dựng</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-orange-600",
                  location.pathname === link.href ? "text-orange-600" : "text-gray-700"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:0123456789"
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm shadow-orange-600/20"
            >
              Liên hệ ngay
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-orange-600 transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "block px-3 py-4 text-base font-medium rounded-md",
                  location.pathname === link.href
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-900 hover:bg-gray-50 hover:text-orange-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 pt-4">
              <a
                href="tel:0123456789"
                className="w-full flex justify-center bg-orange-600 text-white px-5 py-3 rounded-xl text-base font-semibold shadow-sm"
              >
                Gọi tư vấn: 0123.456.789
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
