function Globe() {
  return (
    <svg
      className="globe"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" className="globe-spin" />
      <path d="M3 12h18M4.5 7h15M4.5 17h15" />
    </svg>
  );
}

/**
 * Dennis Snellenberg hero composition, exactly:
 * full-viewport first view, giant centered portrait anchored to the
 * bottom, "Located in" pill bleeding off the left edge, arrow + role
 * on the right, and the huge name marquee scrolling across the bottom
 * in front of the portrait. Nothing else in the hero.
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <figure className="hero-portrait">
        <img src="/images/hero-portrait.svg" alt="Mahmoud Khaled" />
      </figure>

      <div className="location-pill">
        <span>
          Located in
          <br />
          Cairo, Egypt
        </span>
        <span className="location-globe">
          <Globe />
        </span>
      </div>

      <p className="hero-role">
        <span className="hero-role-arrow" aria-hidden="true">
          ↘
        </span>
        Freelance
        <br />
        Web &amp; Mobile Developer
      </p>

      <h1 className="name-marquee" aria-label="Mahmoud Khaled">
        <span className="name-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span className="name-copy" key={copy}>
              Mahmoud Khaled&nbsp;—&nbsp;Mahmoud Khaled&nbsp;—&nbsp;
            </span>
          ))}
        </span>
      </h1>
    </section>
  );
}
