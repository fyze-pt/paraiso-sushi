import { useState } from "react";
import "./Reservation.css";
import { useLang } from "../i18n/LangContext";
import translations from "../i18n/translations";

const TIMES = [
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  message: "",
};

export default function Reservation() {
  const { lang } = useLang();
  const t = translations[lang].reservation;

  const [form, setForm] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="reservation section">
      <div className="container">
        <div className="reservation-grid">
          {/* Info lado esquerdo */}
          <div className="reservation-info">
            <span
              className="section-label reveal"
              style={{ color: "var(--bamboo-light)" }}
            >
              {t.label}
            </span>
            <h2
              className="section-title reveal reveal-delay-1"
              style={{ color: "var(--offwhite)" }}
            >
              {t.title1}
              <br />
              {t.title2}
            </h2>
            <div className="res-divider reveal reveal-delay-2" />
            <p className="res-desc reveal reveal-delay-2">{t.desc}</p>

            {/* Contatos */}
            <div className="res-contacts reveal reveal-delay-3">
              {[
                { label: t.contactPhone, value: "(+351) 910 000 000" },
                { label: t.contactEmail, value: "ola@paraisosushi.pt" },
                { label: t.contactHours, value: t.hoursVal },
                {
                  label: t.contactAddr,
                  value: "Av. General Humberto Delgado, 41 — Costa da Caparica",
                },
              ].map(({ label, value }) => (
                <div key={label} className="res-contact-item">
                  <span className="res-contact-icon" aria-hidden="true">
                    ✦
                  </span>
                  <div>
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Decoração de onda */}
            <div className="res-wave-deco" aria-hidden="true">
              <svg
                viewBox="0 0 200 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 25 Q25 5 50 25 Q75 45 100 25 Q125 5 150 25 Q175 45 200 25"
                  stroke="rgba(245,245,240,0.15)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0 35 Q25 15 50 35 Q75 55 100 35 Q125 15 150 35 Q175 55 200 35"
                  stroke="rgba(245,245,240,0.08)"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Formulário */}
          <div className="reservation-form-wrap reveal reveal-delay-2">
            {submitted ? (
              <div className="res-success">
                <div className="res-success-icon" aria-hidden="true">
                  ✓
                </div>
                <h3>{t.successTitle}</h3>
                <p>{t.successMsg}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL);
                  }}
                >
                  {t.newReservation}
                </button>
              </div>
            ) : (
              <form className="res-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="res-name">{t.labelName}</label>
                    <input
                      id="res-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.placeholderName}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="res-email">{t.labelEmail}</label>
                    <input
                      id="res-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="res-phone">{t.labelPhone}</label>
                    <input
                      id="res-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t.placeholderPhone}
                      autoComplete="tel"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="res-guests">{t.labelGuests}</label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? t.person : t.persons}
                        </option>
                      ))}
                      <option value="9+">{t.privateEvent}</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="res-date">{t.labelDate}</label>
                    <input
                      id="res-date"
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="res-time">{t.labelTime}</label>
                    <select
                      id="res-time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">{t.selectTime}</option>
                      {TIMES.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="res-message">{t.labelNotes}</label>
                  <textarea
                    id="res-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t.placeholderNotes}
                    rows={3}
                  />
                </div>

                <button type="submit" className="btn btn-primary res-submit">
                  {t.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
