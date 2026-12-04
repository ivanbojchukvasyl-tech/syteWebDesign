// Додаткове завдання: проп title та вкладений вміст через children
function Section({ id, title, className, children }) {
  return (
    <section id={id} className={className}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default Section;
