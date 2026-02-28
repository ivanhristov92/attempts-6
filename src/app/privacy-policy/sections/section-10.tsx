import content from "../../utils/content-privacy-policy-page.json";

export default function Section10() {
  const section = content["section-10"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
