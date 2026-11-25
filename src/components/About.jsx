import Section from "./Section";
import Education from "./Education";

const About = () => (
  <Section id="about" index="01" label="About">
    <div className="prose reveal">
      <p>
        I'm <strong>Moksh Manral</strong>, a Computer Science undergraduate and full-stack
        developer passionate about building scalable, user-focused web applications. I enjoy
        transforming ideas into fast, responsive, and intuitive digital experiences.
      </p>
      <p>
        My primary stack includes <strong>React, JavaScript, FastAPI, Python, and PostgreSQL</strong>.
        Alongside web development, I'm strengthening my skills in data engineering, backend
        architecture, and data structures &amp; algorithms.
      </p>
      <p>
        Beyond coding, I enjoy solving problems on LeetCode, exploring new technologies, and
        continuously improving my workflow. I'm always eager to learn, collaborate, and build
        software that creates real impact.
      </p>
    </div>
    <Education />
  </Section>
);

export default About;
