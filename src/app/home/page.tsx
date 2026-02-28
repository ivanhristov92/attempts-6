import { Layout } from "./components/layout";
import { Menu } from "./components/menu";
import { Body } from "./components/body";
import { Section1 } from "./components/section-1";
import { Section2 } from "./components/section-2";
import { Section3 } from "./components/section-3";
import { Section4 } from "./components/section-4";
import { Section5 } from "./components/section-5";
import { Section6 } from "./components/section-6";
import { Section7 } from "./components/section-7";
import { Section8 } from "./components/section-8";
import { Section9 } from "./components/section-9";
import { Section10 } from "./components/section-10";
import { Section11 } from "./components/section-11";
import { Footer } from "./components/footer";

export default function NewDesignPage() {
  return (
    <Layout>
      <Menu />
      <Body>
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
        <Section8 />
        <Section9 />
        <Section10 />
        <Section11 />
      </Body>
      <Footer />
    </Layout>
  );
}
