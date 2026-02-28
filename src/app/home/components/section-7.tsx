import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["section-7"];

const assets = {};

export function Section7(props: any) {
  const nReviews = props.numberOfReviews || 235;

  return (
    <section>
      {/* Title */}
      <h2>{sectionContent.title}</h2>
      <p>{sectionContent.subtitle}</p>

      {/* Trustpilot */}
      <div>
        <label>{sectionContent.trustPilot.excellent}</label>
        <div>
          <span>{nReviews}</span>
          <span>{sectionContent.trustPilot.reviewsOn}</span>
          <img src="" alt="Trustpilot logo" />
        </div>
      </div>

      {/* Reviews */}
      <div>
        <div>{sectionContent.testimonials["testimonial-1"].title}</div>
        <p>{sectionContent.testimonials["testimonial-1"].description}</p>

        <div>
          <span>{sectionContent.reviewedBy}</span>
          <span>{sectionContent.testimonials["testimonial-1"].reviewer}</span>
        </div>
      </div>
    </section>
  );
}
