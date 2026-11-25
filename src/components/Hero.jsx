import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { headerData, heroData } from "../data";
import { scrollToTarget } from "../scroll";

const Hero = () => {
  const [primary, secondary] = heroData.buttons;

  const link = (target) => ({
    href: `#${target}`,
    onClick: (e) => {
      e.preventDefault();
      scrollToTarget(target);
    },
  });

  return (
    <section className="hero" id="home">
      <div className="shell">
        <p className="hero-eyebrow hero-fade">
          <span className="pulse" aria-hidden="true" />
          {headerData.badge}
          <span className="sep">/</span>
          {heroData.location}
        </p>

        <h1 className="hero-title">
          <span className="hero-line">
            <span>
              {heroData.title.line1} {heroData.title.line2}
            </span>
          </span>
          <span className="hero-line">
            <span className="accent-text">{heroData.title.highlight}</span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-desc hero-fade">{heroData.description}</p>
          <div className="hero-actions hero-fade">
            <a {...link(primary.target)} className="btn btn-primary magnetic">
              {primary.label} <FiArrowRight size={15} />
            </a>
            <a {...link(secondary.target)} className="btn btn-ghost magnetic">
              {secondary.label} <FiArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <dl className="hero-stats hero-fade">
          {heroData.stats.map(({ value, label }) => (
            <div key={label}>
              <dt data-value={value}>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
