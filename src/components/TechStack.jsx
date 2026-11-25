import Section from "./Section";
import { stack } from "../data";

const TechStack = () => (
  <Section id="stack" index="03" label="Tech stack">
    <dl className="stack stagger">
      {stack.map((col) => (
        <div key={col.heading}>
          <dt>{col.heading}</dt>
          <dd>
            {col.pills.map(({ name }) => (
              <span key={name}>{name}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default TechStack;
