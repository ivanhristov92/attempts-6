import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";

const sectionContent = content["footer"];

const assets = {};

export function Footer() {
  return (
    <section>
      <img src="" alt="Logo image" />

      {/* Contacts */}
      <div>
        <p>
          <img src="" alt="Address icon" />
          <span>{sectionContent.address}</span>
        </p>
        <p>
          <img src="" alt="Email icon" />
          <span>{sectionContent.email}</span>
        </p>
        <p>
          <img src="" alt="Phone icon" />
          <span>{sectionContent.phone}</span>
        </p>
      </div>

      {/* Our services */}

      <div>
        <h3>{sectionContent.links.services.title}</h3>

        <ul>
          {sectionContent.links.services.items.map((item, index) => (
            <li key={index}>
              <a href={item.url}>{item.text}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Useful links */}
      <div>
        <h3>{sectionContent.links.usefulLinks.title}</h3>

        <ul>
          {sectionContent.links.usefulLinks.items.map((item, index) => (
            <li key={index}>
              <a href={item.url}>{item.text}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Others */}
      <div>
        <h3>{sectionContent.links.others.title}</h3>

        <ul>
          {sectionContent.links.others.items.map((item, index) => (
            <li key={index}>
              <a href={item.url}>{item.text}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Socials */}
      <div>
        <h3>{sectionContent.links.socials.title}</h3>

        <ul>
          {sectionContent.links.socials.items.map((item, index) => (
            <li key={index}>
              <a href={item.url}>{item.text}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
