import Section from "./Section";
import { currentLearning, interests } from "../data";

const Group = ({ title, items }) => (
  <div>
    <h3 className="subhead reveal">{title}</h3>
    <div className="chips stagger">
      {items.map((item) => (
        <span className="chip" key={item}>
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Now = () => (
  <Section id="now" index="06" label="Now">
    <div className="now">
      <Group title="Currently learning" items={currentLearning} />
      <Group title="Interests" items={interests} />
    </div>
  </Section>
);

export default Now;
