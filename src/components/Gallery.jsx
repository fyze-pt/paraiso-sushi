import "./Gallery.css";
import l1 from "../assets/img/l1.png";
import l2 from "../assets/img/l2.png";
import l3 from "../assets/img/l3.png";
import l5 from "../assets/img/l5.png";
import l6 from "../assets/img/l6.png";
import l7 from "../assets/img/l7.png";
import l8 from "../assets/img/l8.png";
import l9 from "../assets/img/l9.png";
import l10 from "../assets/img/l10.png";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";

const SRCS = [l1, l2, l3, l9, l5, l6, l7, l8, l10];
const SIZES = [
  "tall",
  "normal",
  "normal",
  "wide",
  "normal",
  "normal",
  "normal",
  "normal",
  "wide",
];

export default function Gallery() {
  const { lang } = useLang();
  const t = translations[lang].gallery;

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <div className="gallery-header">
          <span className="section-label reveal">{t.label}</span>
          <h2 className="section-title reveal reveal-delay-1">
            {t.title1}
            <br />
            {t.title2}
          </h2>
          <p className="gallery-subtitle reveal reveal-delay-2">{t.subtitle}</p>
        </div>

        <div className="gallery-grid reveal">
          {SRCS.map((src, i) => (
            <figure
              key={i}
              className={`gallery-item gallery-item--${SIZES[i]}`}
            >
              <img src={src} alt={t.alts[i]} loading="lazy" />
              <figcaption className="gallery-item__caption">
                <span>{t.alts[i]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Wave base */}
      <div className="gallery-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,35 C360,0 1080,70 1440,35 L1440,70 L0,70 Z"
            fill="var(--sage)"
          />
        </svg>
      </div>
    </section>
  );
}
