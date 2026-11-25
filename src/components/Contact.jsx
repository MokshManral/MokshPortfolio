import { FiArrowUpRight } from "react-icons/fi";
import Section from "./Section";
import { contactData } from "../data";

const kindOf = (href) => {
  if (href.startsWith("mailto:")) return "Email";
  if (href.endsWith(".pdf")) return "Resume";
  if (href.includes("github")) return "GitHub";
  if (href.includes("linkedin")) return "LinkedIn";
  return "Link";
};

const Contact = () => {
  const { heading, links } = contactData;

  return (
    <Section id="contact" index="08" label={contactData.title} className="contact">
      <h2 className="contact-heading">
        <span className="mask-line">
          <span>
            {heading.line1} {heading.highlight}
          </span>
        </span>
        <span className="mask-line">
          <span>
            {heading.line2} <span className="accent-text">{heading.line3}</span>
          </span>
        </span>
      </h2>

      <div className="contact-links stagger">
        {links.map(({ label, href }) => (
          <a
            key={label}
            className="contact-link"
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
          >
            <span>
              <small>{kindOf(href)}</small>
              {label}
            </span>
            <FiArrowUpRight size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
    </Section>
  );
};

export default Contact;
