import content from "../../utils/content-contact-us-page.json";

export default function Section3() {
  const section = content["section-3"];
  return (
    <section>
      <h2>{section.title}</h2>
      <p>{section.paragraphs[0]}</p>
      <ul>
        {section.paragraphs.slice(1).map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
