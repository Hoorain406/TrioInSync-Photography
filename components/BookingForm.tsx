"use client";

import { useState } from "react";

type BookingFormProps = { initialService?: string };

export default function BookingForm({ initialService = "" }: BookingFormProps) {
  const [values, setValues] = useState({ name: "", email: "", service: initialService, date: "", details: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const update = (key: keyof typeof values, value: string) => { setValues(current => ({ ...current, [key]: value })); setSuccess(false); };

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.service) next.service = "Choose a photography service.";
    if (!values.date) next.date = "Choose a preferred date.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSuccess(true);
  }

  return <form className="form-card" onSubmit={submit} noValidate>
    {success ? <div className="success-panel"><span className="success-icon">✓</span><h3>Your enquiry is ready.</h3><p>Thanks, {values.name}. This is a frontend demo, so nothing has been sent or saved to a server.</p><button type="button" className="button button-dark" onClick={() => { setValues({ name: "", email: "", service: "", date: "", details: "" }); setSuccess(false); }}>Send another enquiry</button></div> : <>
      <div className="form-heading"><p className="eyebrow">LET’S PLAN YOUR SESSION</p><h3>Tell us what you’re dreaming of.</h3></div>
      <div className="form-grid">
        <label>Your name<input value={values.name} onChange={e => update("name", e.target.value)} placeholder="Full name" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
        <label>Email address<input type="email" value={values.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
        <label>Photography service<select value={values.service} onChange={e => update("service", e.target.value)}><option value="">Choose a service</option><option>Portrait & personal branding</option><option>Wedding stories</option><option>Fashion & editorial</option><option>Travel & lifestyle</option><option>Events & gatherings</option></select>{errors.service && <small className="field-error">{errors.service}</small>}</label>
        <label>Preferred date<input type="date" value={values.date} onChange={e => update("date", e.target.value)} />{errors.date && <small className="field-error">{errors.date}</small>}</label>
      </div>
      <label>A little about your idea<textarea rows={4} value={values.details} onChange={e => update("details", e.target.value)} placeholder="Location, mood, number of people, or anything you'd like us to know…" /></label>
      <button className="button button-dark form-submit" type="submit">Request a session <span>↗</span></button>
    </>}
  </form>;
}