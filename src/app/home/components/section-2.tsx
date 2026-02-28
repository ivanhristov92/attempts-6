import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-2"];

const assets = {};

export function Section2() {
  return (
    <section>
      <h1>{sectionContent.title}</h1>
      <p>{sectionContent.subtitle}</p>

      <div>
        <label>{sectionContent.limitedOffersLabel}</label>
        <h2>{sectionContent["offer-1"].title}</h2>
        <p>{sectionContent["offer-1"].description}</p>

        <button>{sectionContent.offerCta}</button>
      </div>
    </section>
  );
}
