import content from "../../utils/content-service-terms-and-conditions-page.json";

export default function Section2() {
  const section = content["section-2"];
  return (
    <section>
      <h2>{section?.title}</h2>
      {section?.paragraphs?.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
