import { useState } from "react";
import "./Menu.css";
import c1 from "../assets/img/c1.png";
import c2 from "../assets/img/c2.png";
import c3 from "../assets/img/c3.png";
import c4 from "../assets/img/c4.png";
import c5 from "../assets/img/c5.png";
import c6 from "../assets/img/c6.png";
import c7 from "../assets/img/c7.png";
import c8 from "../assets/img/c8.png";
import c9 from "../assets/img/c9.png";
import c10 from "../assets/img/c10.png";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";

const IMGS = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10];

export default function Menu() {
  const { lang } = useLang();
  const t = translations[lang].menu;

  const [active, setActive] = useState(t.cats[0]);

  // Sync active tab when language changes (e.g. "Todos" → "All")
  const resolvedActive = t.cats.includes(active) ? active : t.cats[0];

  const TAG_LABELS = { chef: t.tagChef, popular: t.tagPopular, novo: t.tagNew };

  const ITEMS = t.items.map((item, i) => ({
    ...item,
    category: t.categories[i],
    img: IMGS[i],
  }));

  const filtered =
    resolvedActive === t.cats[0]
      ? ITEMS
      : ITEMS.filter((i) => i.category === resolvedActive);

  return (
    <section id="menu" className="menu-section">
      {/* Wave topo */}
      <div className="menu-wave-top" aria-hidden="true">
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,32 C480,64 960,0 1440,32 L1440,0 L0,0 Z" fill="#F5F5F0" />
        </svg>
      </div>

      <div className="container">
        {/* Header */}
        <div className="menu-header">
          <span className="section-label reveal">{t.label}</span>
          <h2 className="section-title reveal reveal-delay-1">
            {t.title1}
            <br />
            <em>{t.title2}</em>
          </h2>
          <p className="menu-subtitle reveal reveal-delay-2">{t.subtitle}</p>
        </div>

        {/* Abas */}
        <div
          className="menu-tabs reveal reveal-delay-2"
          role="tablist"
          aria-label={t.ariaTab}
        >
          {t.cats.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={resolvedActive === cat}
              className={`menu-tab ${resolvedActive === cat ? "menu-tab--active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="menu-grid">
          {filtered.map((item) => (
            <article key={item.name} className="menu-card reveal">
              <div className="menu-card__img">
                <img src={item.img} alt={item.name} loading="lazy" />
                {item.tag && (
                  <span
                    className={`menu-card__tag menu-card__tag--${item.tag}`}
                  >
                    {TAG_LABELS[item.tag]}
                  </span>
                )}
              </div>
              <div className="menu-card__body">
                <div className="menu-card__top">
                  <h3 className="menu-card__name">{item.name}</h3>
                  <span className="menu-card__price">{item.price}</span>
                </div>
                <p className="menu-card__desc">{item.desc}</p>
                <button
                  className="menu-card__cta"
                  onClick={() =>
                    document
                      .getElementById("reservation")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <span>{t.orderNow}</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA final */}
        <div className="menu-cta reveal">
          <p>{t.ctaText}</p>
          <button
            className="btn btn-dark"
            onClick={() =>
              document
                .getElementById("reservation")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t.ctaBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
