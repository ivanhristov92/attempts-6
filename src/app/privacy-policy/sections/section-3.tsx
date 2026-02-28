import content from "../../utils/content-privacy-policy-page.json";

export default function Section3() {
  const section = content["section-3"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
