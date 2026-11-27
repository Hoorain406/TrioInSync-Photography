"use client";
import { useState } from "react";

type Values = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  else if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!emailPattern.test(v.email.trim())) e.email = "Enter a valid email, like name@example.com.";
  if (!v.message.trim()) e.message = "Please tell us a little about your project.";
  else if (v.message.trim().length < 10) e.message = "Please add at least 10 characters.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [sent, setSent] = useState(false);

  function update(field: keyof Values, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  }
  function blur(field: keyof Values) {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(nextErrors).length) return;
    setSent(true);
  }
  const errorFor = (field: keyof Values) => touched[field] ? errors[field] : undefined;

  return <form className="contact-form" onSubmit={submit} noValidate>
    {sent ? <div className="success-panel" role="status" aria-live="polite">
      <span className="success-icon">✓</span><p className="eyebrow">MESSAGE READY</p>
      <h3>Thanks, {values.name.trim()}.</h3>
      <p>Your message passed validation. This student project is frontend-only, so it does not send or store messages on a server.</p>
      <button className="button button-dark" type="button" onClick={() => { setValues({ name: "", email: "", message: "" }); setErrors({}); setTouched({}); setSent(false); }}>Write another message <span>↗</span></button>
    </div> : <>
      <div className="form-heading"><p className="eyebrow">LET’S MAKE SOMETHING LAST</p><h3>Tell us about it.</h3></div>
      <label htmlFor="contact-name">Your name
        <input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={e => update("name", e.target.value)} onBlur={() => blur("name")} placeholder="Your full name" aria-invalid={Boolean(errorFor("name"))} aria-describedby={errorFor("name") ? "contact-name-error" : undefined} required />
        {errorFor("name") && <span className="field-error" id="contact-name-error">{errorFor("name")}</span>}
      </label>
      <label htmlFor="contact-email">Email address
        <input id="contact-email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={e => update("email", e.target.value)} onBlur={() => blur("email")} placeholder="you@example.com" aria-invalid={Boolean(errorFor("email"))} aria-describedby={errorFor("email") ? "contact-email-error" : undefined} required />
        {errorFor("email") && <span className="field-error" id="contact-email-error">{errorFor("email")}</span>}
      </label>
      <label htmlFor="contact-message">Your message
        <textarea id="contact-message" name="message" rows={5} value={values.message} onChange={e => update("message", e.target.value)} onBlur={() => blur("message")} placeholder="Tell us a little about what you have in mind…" aria-invalid={Boolean(errorFor("message"))} aria-describedby={errorFor("message") ? "contact-message-error" : undefined} required />
        {errorFor("message") && <span className="field-error" id="contact-message-error">{errorFor("message")}</span>}
      </label>
      <p className="form-hint">All fields are required. Your email is checked before the form can continue.</p>
      <button className="button button-dark" type="submit">Send a message <span>↗</span></button>
    </>}
  </form>;
}
