import { experience } from "@/data/content";
import Section from "@/components/Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((e, i) => (
          <li
            key={e.period}
            className={`row py-7 border-b border-rule ${i === 0 ? "border-t" : ""}`}
          >
            <div className="note pt-1.5 flex items-center gap-2 self-start">
              {i === 0 && (
                <span className="dot-live inline-block h-2 w-2 rounded-full bg-ok" />
              )}
              {e.period}
            </div>
            <div>
              <h3 className="text-xl font-bold text-fg">
                {e.role}
                <span className="font-normal text-soft">, {e.org}</span>
              </h3>
              <p className="prose mt-2 max-w-[66ch]">{e.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
