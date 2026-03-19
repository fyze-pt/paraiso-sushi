import { useState, useEffect } from "react";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";
import "./Header.css";

export default function Header() {
  const { lang, toggle } = useLang();
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = [
    { label: t.home, id: "hero" },
    { label: t.about, id: "about" },
    { label: t.menu, id: "menu" },
    { label: t.gallery, id: "gallery" },
  ];

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner container">
        {/* Logo */}
        <button
          className="header__logo"
          onClick={() => scrollTo("hero")}
          aria-label={t.ariaHome}
        >
          <div className="logo-circle">
            <span className="logo-main">PARAÍSO</span>
            <span className="logo-sub">SUSHI'N PARADISE</span>
          </div>
        </button>

        {/* Nav desktop */}
        <nav
          className={`header__nav ${menuOpen ? "header__nav--open" : ""}`}
          aria-label={t.ariaNav}
        >
          {navLinks.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)} className="nav-link">
              {label}
            </button>
          ))}
        </nav>

        {/* CTA + Lang + Burger */}
        <div className="header__actions">
          <button
            className="btn btn-primary btn--sm"
            onClick={() => scrollTo("reservation")}
          >
            {t.reserve}
          </button>
          <button
            className={`lang-toggle ${scrolled ? "lang-toggle--dark" : ""}`}
            onClick={toggle}
            aria-label={
              lang === "pt" ? "Switch to English" : "Mudar para Português"
            }
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>
          <button
            className={`burger ${menuOpen ? "burger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.ariaClose : t.ariaOpen}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
