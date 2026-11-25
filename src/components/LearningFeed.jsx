import Section from "./Section";
import { learningFeed } from "../data";

const LearningFeed = () => (
  <Section id="learning" index="05" label="Learning in public">
    <div className="feed reveal">
      <div className="feed-head">
        <span className="feed-cmd">
          <b>$</b> git log --author={learningFeed.author} --since="{learningFeed.month}"
        </span>
        <span>{learningFeed.commits} commits</span>
      </div>
      <ul className="stagger">
        {learningFeed.updates.map((update) => (
          <li key={update}>{update}</li>
        ))}
      </ul>
    </div>
  </Section>
);

export default LearningFeed;
