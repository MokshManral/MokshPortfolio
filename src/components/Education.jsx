import { timeline } from "../data";

const Education = () => (
  <ol className="edu stagger">
    {timeline.map((t) => (
      <li key={t.year + t.role}>
        <span className="edu-year">{t.year}</span>
        <div>
          <div className="edu-role">{t.role}</div>
          <div className="edu-co">{t.co}</div>
        </div>
      </li>
    ))}
  </ol>
);

export default Education;
