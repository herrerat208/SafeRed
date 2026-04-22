import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { path: "/", label: "Inicio" },
    { path: "/info", label: "Riesgos y Consejos" },
    { path: "/padres", label: "Padres y Docentes" },
    { path: "/recursos", label: "Recursos" },
    { path: "/test", label: "Test" },
    { path: "/extra", label: "Sobre Nosotros" },
    { path: "/contacto", label: "Contacto" },
  ];

  return (
    <nav className={`navbar navbar-expand-lg fixed-top navbar-custom ${scrolled ? 'scrolled' : ''}`}>
      <div className="container d-flex justify-content-between align-items-center">
        {/* LOGO Y NOMBRE */}
        <Link className="navbar-brand-custom d-flex align-items-center gap-2" to="/">
          <span className="d-none d-sm-inline">SafeRed</span>
        </Link>
        
        {/* Botón Móvil */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menú"
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Enlaces */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {links.map((l) => (
              <li className="nav-item" key={l.path}>
                <Link 
                  className={`nav-link ${location.pathname === l.path ? 'active' : ''}`} 
                  to={l.path}
                  onClick={() => setIsOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}