import { approach } from "@/data/content";
import Section from "@/components/Section";
import Skills from "@/components/Skills";

export default function Approach() {
  return (
    <Section id="approach" title={approach.heading} intro={approach.lead}>
      <div className="grid md:grid-cols-3 gap-x-10 gap-y-10">
        {approach.principles.map((pr) => (
          <div key={pr.title} className="border-t border-fg pt-5">
            <h3 className="display-2 text-[1.45rem] text-fg">{pr.title}</h3>
            <p className="prose mt-3">{pr.body}</p>
          </div>
        ))}
      </div>

      <Skills />
    </Section>
  );
}
