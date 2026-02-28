import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-3"];

const assets = {};

export function Section3() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>

      <div>
        <div>
          <h3>{sectionContent["service-1"].title}</h3>
          <p>{sectionContent["service-1"].description}</p>
          <button>{sectionContent["service-1"].cta}</button>
        </div>
        <div>
          <h3>{sectionContent["service-2"].title}</h3>
          <p>{sectionContent["service-2"].description}</p>
          <button>{sectionContent["service-2"].cta}</button>
        </div>
        <div>
          <h3>{sectionContent["service-3"].title}</h3>
          <p>{sectionContent["service-3"].description}</p>
          <button>{sectionContent["service-3"].cta}</button>
        </div>
      </div>
    </section>
  );
}
