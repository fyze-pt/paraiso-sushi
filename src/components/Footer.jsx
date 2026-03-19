import "./Footer.css";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";

export default function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLang();
  const t = translations[lang].footer;

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="footer">
      {/* Wave topo */}
      <div className="footer-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,32 C480,64 960,0 1440,32 L1440,0 L0,0 Z"
            fill="var(--sage)"
          />
        </svg>
      </div>

      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <button
              className="footer-logo"
              onClick={() => scrollTo("hero")}
              aria-label={t.ariaHome}
            >
              <div className="footer-logo-circle">
                <span>PARAÍSO</span>
                <small>SUSHI'N PARADISE</small>
              </div>
            </button>
            <p className="footer-tagline">
              {t.tagline.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </p>

            {/* Social */}
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="TikTok">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.72a4.84 4.84 0 0 1-1.01-.03z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-links">
            <div className="footer-col">
              <h4>{t.navTitle}</h4>
              <ul>
                {t.navItems.map(([id, label]) => (
                  <li key={id}>
                    <button onClick={() => scrollTo(id)}>{label}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>{t.menuTitle}</h4>
              <ul>
                {t.menuItems.map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollTo("menu")}>{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>{t.contactTitle}</h4>
              <ul>
                <li>
                  <span>Av. General Humberto Delgado, 41</span>
                </li>
                <li>
                  <span>Costa da Caparica 2825-488, Portugal</span>
                </li>
                <li>
                  <span>(+351) 910 000 000</span>
                </li>
                <li>
                  <span>ola@paraisosushi.pt</span>
                </li>
                <li>
                  <span>{t.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Paraíso Sushi'n Paradise. {t.rights}
          </p>
          <p className="footer-credits">{t.credits}</p>
        </div>
      </div>
    </footer>
  );
}
