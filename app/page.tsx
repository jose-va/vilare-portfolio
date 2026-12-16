import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/json-ld";
import { homeSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <Hero />
      <Projects />
      <Services />
      <About />
      <Journey />
      <Contact />
    </>
  );
}
