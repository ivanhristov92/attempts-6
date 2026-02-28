import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-8"];

const assets = {};

export function Section8() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>

      <ul>
        <li>{sectionContent["feature-1"].description}</li>
        <li>{sectionContent["feature-2"].description}</li>
        <li>{sectionContent["feature-3"].description}</li>
      </ul>

      <button>{sectionContent.cta}</button>
    </section>
  );
}
