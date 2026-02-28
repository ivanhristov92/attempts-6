import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-11"];

const assets = {};

export function Section11() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>
      <button>{sectionContent.cta}</button>
    </section>
  );
}
