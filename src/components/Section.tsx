/** A document section: a heavy rule, the heading, then rows with a margin column. */
export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 pb-24">
      <div className="doc">
        <div className="border-t-2 border-fg pt-8 sm:pt-10">
          <h2 className="display-2 text-[clamp(2.1rem,5vw,3.9rem)] text-fg">
            {title}
          </h2>
          {intro && <p className="lead mt-5 max-w-[46ch] !text-body">{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
