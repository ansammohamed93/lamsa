import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/contact.css";

const today = () => new Date().toISOString().slice(0, 10);

export default function Contact() {
  const { t, lang } = useLang();
  const page = t.contact;
  const form = t.booking.form;
  const routerState = useLocation().state;
  usePageTitle(t.nav.contact);

  const prefill =
    routerState && routerState.services
      ? `${routerState.look}: ${routerState.services.join(", ")}`
      : "";

  const [values, setValues] = useState({
    name: "",
    phone: "",
    service: routerState && routerState.services ? routerState.services[0] : "",
    date: "",
    time: "",
    notes: prefill,
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: null }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 3) next.name = form.nameShort;
    if (!/^01\d{9}$/.test(values.phone.replace(/\s/g, ""))) next.phone = form.phoneInvalid;
    if (!values.service) next.service = form.required;
    if (!values.date) next.date = form.required;
    if (values.date && values.date < today()) next.date = form.datePast;
    if (!values.time) next.time = form.required;
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  const summary = [
    form.whatsappIntro,
    `${form.summaryName}: ${values.name}`,
    `${form.summaryPhone}: ${values.phone}`,
    `${form.summaryService}: ${values.service}`,
    `${form.summaryDate}: ${values.date}`,
    `${form.summaryTime}: ${values.time}`,
    values.notes ? `${form.summaryNotes}: ${values.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{t.booking.eyebrow}</p>
          <h1>{t.booking.title}</h1>
          <p className="page-lead">{t.booking.subtitle}</p>
        </header>

        <div className="contact-grid">
          <Reveal className="booking-panel">
            {sent ? (
              <div className="booking-done">
                <h2>{form.successTitle}</h2>
                <p>{form.successText}</p>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summary)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  {form.successWhatsapp}
                </a>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setSent(false);
                    setValues({ name: "", phone: "", service: "", date: "", time: "", notes: "" });
                  }}
                >
                  {form.successReset}
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={submit} noValidate>
                <ol className="booking-steps">
                  {t.booking.steps.map((step, i) => (
                    <li key={step}>
                      <span>{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>

                <label className="field">
                  <span>{form.name}</span>
                  <input
                    type="text"
                    value={values.name}
                    onChange={set("name")}
                    placeholder={form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <em>{errors.name}</em>}
                </label>

                <label className="field">
                  <span>{form.phone}</span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={values.phone}
                    onChange={set("phone")}
                    placeholder={form.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>

                <label className="field">
                  <span>{form.service}</span>
                  <select value={values.service} onChange={set("service")} aria-invalid={Boolean(errors.service)}>
                    <option value="">{form.servicePlaceholder}</option>
                    {t.booking.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && <em>{errors.service}</em>}
                </label>

                <div className="field-row">
                  <label className="field">
                    <span>{form.date}</span>
                    <input
                      type="date"
                      value={values.date}
                      min={today()}
                      onChange={set("date")}
                      aria-invalid={Boolean(errors.date)}
                    />
                    {errors.date && <em>{errors.date}</em>}
                  </label>

                  <label className="field">
                    <span>{form.time}</span>
                    <select value={values.time} onChange={set("time")} aria-invalid={Boolean(errors.time)}>
                      <option value="">{form.timePlaceholder}</option>
                      {form.times.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && <em>{errors.time}</em>}
                  </label>
                </div>

                <label className="field">
                  <span>{form.notes}</span>
                  <textarea rows="3" value={values.notes} onChange={set("notes")} placeholder={form.notesPlaceholder} />
                </label>

                <button type="submit" className="btn">
                  {form.submit}
                </button>
              </form>
            )}
          </Reveal>

          <aside className="contact-side">
            <div className="side-card">
              <p className="side-title">{t.booking.asideTitle}</p>
              <p>{t.booking.asideText}</p>
            </div>

            <div className="side-card">
              <p className="side-title">{page.addressTitle}</p>
              <p>{site.address[lang]}</p>
              <a className="side-link" href={site.maps} target="_blank" rel="noopener noreferrer">
                {page.mapCta}
              </a>
            </div>

            <div className="side-card">
              <p className="side-title">{page.phoneTitle}</p>
              <a className="side-link" href={`tel:${site.phone}`} dir="ltr">
                {site.phoneLabel}
              </a>
              <a className="side-link" href={`mailto:${site.email}`} dir="ltr">
                {site.email}
              </a>
            </div>

            <div className="side-card">
              <p className="side-title">{page.hoursTitle}</p>
              <ul className="hours-list">
                {page.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span dir="ltr">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-card side-card-accent">
              <p className="side-title">{page.whatsappTitle}</p>
              <p>{page.whatsappText}</p>
              <a
                className="side-link"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
