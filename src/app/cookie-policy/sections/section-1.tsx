import content from "../../utils/content-cookie-policy-page.json";

export default function Section1() {
  const section = content["sction-1"] || content["section-1"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
