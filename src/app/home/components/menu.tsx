import content from "../../utils/content-home-page.json";
import Image from "next/image";
import Link from "next/link";
import styles from "./menu.module.scss";

const sectionContent = content.menu;

const assets = {
  logoImage: "assets/menu/logo.svg",
  logoImageAlt: "Logo image",
  phoneIcon: "assets/menu/phone-call.svg",
  phoneIconAlt: "Phone icon",
  arrowIcon: "assets/menu/icon-arrow.svg",
  arrowIconAlt: "Arrow icon",
};

export function Menu() {
  return (
    <section className={styles["menu"]}>
      {/* Logo */}
      <Image
        className={styles["logo"]}
        src={assets.logoImage}
        width={1}
        height={1}
        alt={assets.logoImageAlt}
      />

      {/* Items */}
      <div>
        <ul className={styles["menu-items-list"]}>
          {sectionContent.items.map((item, index) => (
            <Link className={styles["menu-item"]} href={item.url}>
              {item.text}
            </Link>
          ))}
        </ul>
      </div>

      {/* Cta */}

      <div className={styles["cta-buttons"]}>
        <button className={styles["button--text"]}>
          <Image
            className={styles["button__icon--left"]}
            src={assets.phoneIcon}
            width={1}
            height={1}
            alt={assets.phoneIconAlt}
          />
          <span className={styles["button-label"]}>
            {sectionContent.cta.ctaPhoneNumber}
          </span>
        </button>
        <button className={styles["button--outlined"]}>
          <span className={styles["button-label"]}>
            {sectionContent.cta.ctaBooking}
          </span>
          <Image
            className={styles["button__icon--right"]}
            src={assets.arrowIcon}
            width={1}
            height={1}
            alt={assets.arrowIconAlt}
          />
        </button>
      </div>
    </section>
  );
}
