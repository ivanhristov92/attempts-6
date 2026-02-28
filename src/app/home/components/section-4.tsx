import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-4"];

const assets = {};

export function Section4() {
  return (
    <section>
      <label htmlFor="">{sectionContent.label}</label>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>
      <button>{sectionContent.cta}</button>
    </section>
  );
}
