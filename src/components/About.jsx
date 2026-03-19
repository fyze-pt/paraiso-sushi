import "./About.css";
import c1 from "../assets/img/c1.png";
import c2 from "../assets/img/c2.png";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";

export default function About() {
  const { lang } = useLang();
  const t = translations[lang].about;

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__grid">
          {/* Texto */}
          <div className="about__text">
            <span className="section-label reveal">{t.label}</span>
            <h2 className="section-title reveal reveal-delay-1">
              {t.title1}
              <br />
              <em>{t.title2}</em>
            </h2>
            <div className="about__divider reveal reveal-delay-2" />
            <p className="about__para reveal reveal-delay-2">{t.p1}</p>
            <p className="about__para reveal reveal-delay-3">{t.p2}</p>

            {/* Stats */}
            <div className="about__stats reveal reveal-delay-3">
              <div className="stat">
                <span className="stat__num">08</span>
                <span className="stat__label">{t.stat1Label}</span>
              </div>
              <div className="stat">
                <span className="stat__num">40+</span>
                <span className="stat__label">{t.stat2Label}</span>
              </div>
              <div className="stat">
                <span className="stat__num">100%</span>
                <span className="stat__label">{t.stat3Label}</span>
              </div>
            </div>
          </div>

          {/* Visuais */}
          <div className="about__visuals reveal">
            <div className="about__img-main">
              <img src={c1} alt={t.img1Alt} loading="lazy" />
            </div>
            <div className="about__img-accent">
              <img src={c2} alt={t.img2Alt} loading="lazy" />
            </div>
            <div className="about__wave-deco" aria-hidden="true">
              <svg
                viewBox="0 0 180 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 30 Q30 0 60 30 Q90 60 120 30 Q150 0 180 30"
                  stroke="var(--bamboo-pale)"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.7"
                />
                <path
                  d="M0 42 Q30 12 60 42 Q90 72 120 42 Q150 12 180 42"
                  stroke="var(--sand)"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
