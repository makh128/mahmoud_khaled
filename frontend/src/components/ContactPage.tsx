import {
  useEffect,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { LineReveal, Magnetic } from "./ui.tsx";

interface ContactForm {
  name: string;
  email: string;
  organization: string;
  services: string;
  message: string;
}

const emptyForm: ContactForm = {
  name: "",
  email: "",
  organization: "",
  services: "",
  message: "",
};

const fields = [
  {
    name: "name",
    number: "01",
    label: "What's your name?",
    placeholder: "John Doe *",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "email",
    number: "02",
    label: "What's your email?",
    placeholder: "john@doe.com *",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    name: "organization",
    number: "03",
    label: "What's the name of your organization?",
    placeholder: "John & Doe ®",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
  {
    name: "services",
    number: "04",
    label: "What services are you looking for?",
    placeholder: "Web development, mobile app…",
    type: "text",
    autoComplete: "off",
    required: false,
  },
] as const;


/**
 * Dennis-style contact page: one dark canvas, form in the left column,
 * details sidebar on the right, blue "Send it!" circle overlapping the
 * final divider. Wired to the existing /api/contact endpoint.
 */
function useCairoTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date())
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export default function ContactPage() {
  const time = useCairoTime();
  const year = new Date().getFullYear();
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (
      form.name.trim().length < 2 ||
      !/.+@.+\..+/.test(form.email.trim()) ||
      form.message.trim().length < 5
    ) {
      setStatus({
        ok: false,
        text: "Please fill in your name, a valid email and your message.",
      });
      return;
    }
    // Map the Dennis fields onto the existing /api/contact payload.
    const subject =
      form.services.trim() ||
      form.organization.trim() ||
      "New project enquiry";
    const message = [
      form.organization.trim() &&
        `Organization: ${form.organization.trim()}`,
      form.services.trim() && `Services: ${form.services.trim()}`,
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");
    try {
      setSubmitting(true);
      setStatus(null);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name.trim(),
          email: form.email.trim(),
          mobile: "",
          subject,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.success) {
        setStatus({
          ok: true,
          text: "Thank you — your message has been sent. I'll get back to you soon.",
        });
        setForm(emptyForm);
      } else if (res.status === 400 && data && data.errors) {
        setStatus({
          ok: false,
          text:
            Object.values(data.errors).join(" ") ||
            "Please check your inputs.",
        });
      } else {
        setStatus({
          ok: false,
          text: (data && data.error) || "Failed to send message.",
        });
      }
    } catch {
      setStatus({
        ok: false,
        text: "Network error. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-grid">
        <h1 className="contact-title">
          <LineReveal
            lines={[<>Let&apos;s start a</>, <>project together</>]}
          />
        </h1>

        <div className="contact-side-head">
          <img
            className="contact-avatar"
            src="/images/about-3.svg"
            alt="Mahmoud Khaled standing by a modern building"
          />
          <svg
            className="contact-arrow"
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 12l40 40M52 26v26H26" />
          </svg>
        </div>

        <form className="contact-form-page" onSubmit={onSubmit} noValidate>
          {fields.map((field, i) => (
            <div
              className="contact-field"
              key={field.name}
              style={{ "--d": `${i * 110}ms` } as CSSProperties}
            >
              <span className="contact-field-number">{field.number}</span>
              <label htmlFor={`contact-${field.name}`}>{field.label}</label>
              <input
                id={`contact-${field.name}`}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                required={field.required}
                value={form[field.name]}
                onChange={onChange}
              />
            </div>
          ))}

          <div
            className="contact-field contact-field--message"
            style={{ "--d": "440ms" } as CSSProperties}
          >
            <span className="contact-field-number">05</span>
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Hello Mahmoud, can you help me with… *"
              required
              value={form.message}
              onChange={onChange}
            />
          </div>

          <div className="contact-submit-wrap">
            <Magnetic>
              <button
                className="contact-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending…" : "Send it!"}
              </button>
            </Magnetic>
          </div>

          {status && (
            <p
              className={`contact-status ${status.ok ? "is-ok" : "is-error"}`}
              role="status"
            >
              {status.text}
            </p>
          )}
        </form>

        <aside className="contact-sidebar">
          <div className="contact-side-group">
            <h2>Contact details</h2>
            <a href="mailto:mahmoud.mk507@gmail.com">
              mahmoud.mk507@gmail.com
            </a>
            <a href="tel:+201069030957">(+20) 106 903 0957</a>
          </div>
          <div className="contact-side-group">
            <h2>Location</h2>
            <span>Based in</span>
            <span>Cairo, Egypt</span>
            <span>Available for freelance projects</span>
          </div>
          <div className="contact-side-group">
            <h2>Socials</h2>
            <a
              href="https://github.com/makh128"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mahmoud-khaled128"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </aside>
      </div>

      {/* Meta-only ending like Dennis /contact — no big footer here. */}
      <div className="contact-footer">
        <p>
          <span className="contact-footer-label">Version</span>
          © {year} Edition
        </p>
        <p>
          <span className="contact-footer-label">Local time</span>
          <span className="footer-time">Cairo, Egypt — {time}</span>
        </p>
        <div className="contact-footer-socials">
          <span className="contact-footer-label">Socials</span>
          <a
            href="https://github.com/makh128"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mahmoud-khaled128"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
