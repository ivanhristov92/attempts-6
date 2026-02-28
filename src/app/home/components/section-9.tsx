import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-9"];

const assets = {};

export function Section9() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>

      {/* Services */}
      <div>
        {/* Group 1 */}
        <ul>
          {sectionContent.services["group-1"].map((s) => {
            return <li key={s}>{s}</li>;
          })}
        </ul>

        {/* Group 2 */}
        <ul>
          {sectionContent.services["group-2"].map((s) => {
            return <li key={s}>{s}</li>;
          })}
        </ul>

        {/* Group 3 */}
        <ul>
          {sectionContent.services["group-3"].map((s) => {
            return <li key={s}>{s}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
