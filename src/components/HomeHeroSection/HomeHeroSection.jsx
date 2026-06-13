"use client";
import "./HomeHeroSection.css";

export default function HomeHeroSection({
  title = "Microsoft Student Clubs OI",
  eyebrow = "Student technology community",
  meta = "Courses / Practice / Community",
  description = "A Microsoft Learn Student Ambassadors-connected community helping students learn technical skills, practice consistently, and grow through peer collaboration.",
  ctaLabel = "Start learning",
  ctaHref = "/courses",
}) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content-main">
          <div className="hero-header">
            <div className="hero-meta-row" aria-label="Platform signals">
              <p className="sm">{eyebrow}</p>
              <p className="sm">{meta}</p>
            </div>
            <h1>{title}</h1>
            <p className="lg">{description}</p>
            <div className="hero-actions">
              <a className="hero-primary-link" href={ctaHref}>
                {ctaLabel}
              </a>
              <a className="hero-secondary-link" href="/game">
                Practice arena
              </a>
            </div>
          </div>

          <div className="hero-signal-panel" aria-label="MSC OI highlights">
            {[
              ["06", "technical tracks"],
              ["24/7", "practice access"],
              ["XP", "ranked progress"],
            ].map(([value, label]) => (
              <div className="hero-signal" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
