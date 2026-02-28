import content from "../../utils/content-404-page.json";

export default function Section1() {
  return (
    <section>
      <h1>{content.title}</h1>
      <p>{content.message}</p>
    </section>
  );
}
