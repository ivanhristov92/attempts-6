import content from "../../utils/content-home-page.json";
import Image from "next/image";
import styles from "./section-1.module.scss";

const sectionContent = content["section-1"];

const assets = {
  arrowBack: "/assets/section-1/icon-arrow-back.svg",
  arrowBackAlt: "Arrow icon",
  heroImage: "/assets/section-1/hero-image.png",
  heroImageAlt: "Hero image",
  trustPilotLogo: "/assets/section-1/trustpilot-logo.svg",
  trustPilotLogoAlt: "Trustpilot logo",
};

export function Section1(props: any) {
  const nReviews = props.numberOfReviews || 235;

  return (
    <section
      className={styles["section-1"]}
      style={{ position: "relative", height: "fit-content" }}
    >
      <div className={styles["layer-1"]}>
        <div className={styles["left-column"]}></div>
        <div className={styles["right-column"]}>
          <Image
            className={styles["hero-image"]}
            src={assets.heroImage}
            width={1}
            height={1}
            alt={assets.heroImageAlt}
          />
        </div>
      </div>
      <div
        className={styles["layer-2"]}
        style={{ transform: "translateY(-100%)", display: "none" }}
      >
        <div className={styles["text-content"]}>
          <h1 className={styles["title"]}>{sectionContent.title}</h1>
          <p className={styles["subtitle"]}>{sectionContent.subtitle}</p>
          <button className={styles["button--filled"]}>
            <span>{sectionContent.ctaBooking}</span>
            <Image
              className={styles["button__icon"]}
              src={assets.arrowBack}
              width={1}
              height={1}
              alt={assets.arrowBackAlt}
            />
          </button>
          <div>
            <span className={styles["reviews__text"]}>{nReviews}</span>
            <span className={styles["reviews__text"]}>
              {sectionContent.trustpilotText}
            </span>
            <Image
              className={styles["reviews__trustpilot-logo"]}
              src={assets.trustPilotLogo}
              width={1}
              height={1}
              alt={assets.trustPilotLogoAlt}
            />
          </div>
        </div>
      </div>

      <div
        className={styles["layer-2"]}
        style={{ position: "absolute", top: 0 }}
      >
        <div className={styles["text-content"]}>
          <h1 className={styles["title"]}>{sectionContent.title}</h1>
          <p className={styles["subtitle"]}>{sectionContent.subtitle}</p>
          <div
            style={{
              paddingTop: 40,
              display: "flex",
              alignItems: "center",
            }}
          >
            <button className={styles["button--filled"]}>
              <span className={styles["button-label"]}>
                {sectionContent.ctaBooking}
              </span>
              <Image
                className={styles["button__icon--right"]}
                src={assets.arrowBack}
                width={1}
                height={1}
                alt={assets.arrowBackAlt}
              />
            </button>

            <span className={styles["reviews__text"]}>{nReviews}</span>
            <span
              className={styles["reviews__text"]}
              style={{
                display: "inline-block",
                padding: 24,
                paddingLeft: 0,
                textWrap: "nowrap",
              }}
            >
              {sectionContent.trustpilotText}
            </span>
            <Image
              className={styles["reviews__trustpilot-logo"]}
              src={assets.trustPilotLogo}
              width={1}
              height={1}
              alt={assets.trustPilotLogoAlt}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
