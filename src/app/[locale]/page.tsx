import { Hero } from "@/components/sections/Hero";
import { Why } from "@/components/sections/Why";
import { Programs } from "@/components/sections/Programs";
import { Learning } from "@/components/sections/Learning";
import { Facilities } from "@/components/sections/Facilities";
import { Safety } from "@/components/sections/Safety";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { VisitBand } from "@/components/sections/VisitBand";
import { Uniform } from "@/components/sections/Uniform";
import { Highlights } from "@/components/sections/Highlights";
import { StructuredData } from "@/components/StructuredData";

export default async function HomePage(props: PageProps<"/[locale]">) {
  const { locale } = await props.params;
  return (
    <>
      <StructuredData locale={locale} />
      <Hero />
      <Highlights />
      <Why />
      <Programs moreHref="/programs" />
      <Learning moreHref="/learning" />
      <Facilities moreHref="/facilities" />
      <Safety moreHref="/safety" />
      <Services moreHref="/services" />
      <Uniform />
      <About moreHref="/about" />
      <VisitBand />
    </>
  );
}
