import React from "react";

import content from "../../utils/content-about-us-page.json";

export default function Section7() {
  const section = content["section-7"];
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
