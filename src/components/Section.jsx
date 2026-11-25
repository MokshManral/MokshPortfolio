const Section = ({ id, index, label, children, className = "" }) => (
  <section id={id} className={`section ${className}`.trim()}>
    <div className="shell section-grid">
      <header className="section-head reveal">
        <span className="section-index">{index}</span>
        <h2 className="section-label">{label}</h2>
      </header>
      <div className="section-body">{children}</div>
    </div>
  </section>
);

export default Section;
