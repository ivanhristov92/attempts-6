import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-5"];

const assets = {};

export function Section5() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>

      <div>
        <div>
          <h3>{sectionContent["feature-1"].title}</h3>
          <p>{sectionContent["feature-1"].description}</p>
        </div>
        <div>
          <h3>{sectionContent["feature-2"].title}</h3>
          <p>{sectionContent["feature-2"].description}</p>
        </div>
        <div>
          <h3>{sectionContent["feature-3"].title}</h3>
          <p>{sectionContent["feature-3"].description}</p>
        </div>
        <div>
          <h3>{sectionContent["feature-4"].title}</h3>
          <p>{sectionContent["feature-4"].description}</p>
        </div>
      </div>
    </section>
  );
}
