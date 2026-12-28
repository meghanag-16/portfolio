import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-start justify-center gap-6 pt-28">
      <h1 className="text-4xl font-bold sm:text-5xl">This page does not exist</h1>
      <p className="max-w-prose text-soft">The address may be mistyped, or the page may have moved.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </div>
  );
}
