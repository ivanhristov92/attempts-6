import content from "../../utils/content-privacy-policy-page.json";

export default function Section6() {
  const section = content["section-6"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
