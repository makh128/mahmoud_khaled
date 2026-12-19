import { useState, type ChangeEvent, type FormEvent } from "react";
import { Reveal } from "./ui.tsx";

interface ContactForm {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

const emptyForm: ContactForm = {
  fullName: "",
  email: "",
  mobile: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const allFilled = Object.values(form).every((v) => v.trim());

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!allFilled) return;
    try {
      setSubmitting(true);
      setStatus(null);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.success) {
        setStatus("Thank you — your message has been sent.");
        setForm(emptyForm);
      } else if (res.status === 400 && data && data.errors) {
        setStatus(
          Object.values(data.errors).join(" ") || "Please check your inputs."
        );
      } else {
        setStatus((data && data.error) || "Failed to send message.");
      }
    } catch {
      setStatus("Network error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <Reveal>
        <p className="section-label">Contact</p>
        <h2 className="section-title">
          Have an idea<span className="gold">?</span>
        </h2>
      </Reveal>
      <div className="contact-grid">
        <Reveal>
          <div className="contact-details">
            <a href="mailto:mahmoud.mk507@gmail.com">
              mahmoud.mk507@gmail.com
            </a>
            <a href="tel:+201069030957">(+20) 106 903 0957</a>
            <span>Fayoum — Cairo — Egypt</span>
            <a
              href="https://www.linkedin.com/in/mahmoud-khaled128"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/makh128"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-row">
              <input
                name="fullName"
                type="text"
                placeholder="Full name"
                required
                value={form.fullName}
                onChange={onChange}
              />
              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                value={form.email}
                onChange={onChange}
              />
            </div>
            <div className="form-row">
              <input
                name="mobile"
                type="text"
                inputMode="numeric"
                placeholder="Mobile number"
                required
                value={form.mobile}
                onChange={onChange}
              />
              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
                value={form.subject}
                onChange={onChange}
              />
            </div>
            <textarea
              name="message"
              rows={6}
              placeholder="Tell me about your project…"
              required
              value={form.message}
              onChange={onChange}
            />
            <button
              className="pill-btn pill-btn--gold"
              type="submit"
              disabled={!allFilled || submitting}
            >
              <span>{submitting ? "Sending…" : "Send message"}</span>
            </button>
            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
