import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="doc py-8">
      <div className=" flex flex-wrap items-baseline justify-between gap-3">
        <span className="text-sm text-fg font-semibold">
          {footer.name}
          <span className="font-normal text-soft">, {footer.role}</span>
        </span>
        <span className="note">
          Set in Archivo, Source Serif and IBM Plex Mono. Built with Next.js.{" "}
          {new Date().getFullYear()}.
        </span>
      </div>
    </footer>
  );
}
