import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";
import "./Hero.css";

export default function Hero() {
  const { lang } = useLang();
  const t = translations[lang].hero;

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero">
      {/* Background */}
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1920&q=85"
          alt=""
          aria-hidden="true"
          className="hero__img"
        />
        <div className="hero__overlay" />
      </div>

      {/* Conteúdo */}
      <div className="hero__content container">
        <span className="hero__label section-label">{t.label}</span>
        <h1 className="hero__title">{t.title}</h1>
        <p className="hero__subtitle">{t.subtitle}</p>
        <p className="hero__desc">
          {t.desc.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </p>
        <div className="hero__actions">
          <button
            className="btn btn-primary"
            onClick={() => scrollTo("reservation")}
          >
            {t.cta1}
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo("menu")}>
            {t.cta2}
          </button>
        </div>

        {/* Badge flutuante */}
        <div className="hero__badge">
          <span>{t.badge1}</span>
          <strong>{t.badge2}</strong>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>{t.scroll}</span>
        <div className="scroll-line" />
      </div>

      {/* Wave SVG */}
      <div className="hero__wave">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#F5F5F0"
          />
        </svg>
      </div>
    </section>
  );
}
