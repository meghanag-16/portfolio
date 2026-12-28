import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  const { person } = portfolioData;
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted">
        <p>{person.name}</p>
        <p>{person.title}</p>
      </div>
    </footer>
  );
}
