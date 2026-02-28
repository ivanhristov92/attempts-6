import content from "../../utils/content-privacy-policy-page.json";

export default function Section8() {
  const section = content["section-8"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
