import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-10"];

const assets = {};

export function Section10() {
  return (
    <section>
      <h2>{sectionContent.title}</h2>

      {/* FAQs */}
      <ul>
        <li>
          <div>{sectionContent.questions["question-1"].q}</div>
          <div>{sectionContent.questions["question-1"].a}</div>
        </li>
        <li>
          <div>{sectionContent.questions["question-2"].q}</div>
          <div>{sectionContent.questions["question-2"].a}</div>
        </li>
        <li>
          <div>{sectionContent.questions["question-3"].q}</div>
          <div>{sectionContent.questions["question-3"].a}</div>
        </li>
        <li>
          <div>{sectionContent.questions["question-4"].q}</div>
          <div>{sectionContent.questions["question-4"].a}</div>
        </li>
      </ul>
    </section>
  );
}
