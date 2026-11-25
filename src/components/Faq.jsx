import Section from "./Section";
import { faqData } from "../data";

const Faq = () => (
  <Section id="faq" index="07" label="FAQ">
    <div className="faq stagger">
      {faqData.map((faq) => (
        <details className="faq-item" key={faq.question} name="faq">
          <summary>
            {faq.question}
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  </Section>
);

export default Faq;
