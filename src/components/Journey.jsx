import Section from "./Section";
import { journey } from "../data";

const Journey = () => (
  <Section id="journey" index="04" label="Journey">
    <ol className="gitlog stagger">
      {journey.map(([hash, msg]) => (
        <li key={hash} className={hash === "HEAD" ? "is-head" : undefined}>
          <span className="hash">{hash}</span>
          <span className="msg">{msg}</span>
        </li>
      ))}
    </ol>
  </Section>
);

export default Journey;
