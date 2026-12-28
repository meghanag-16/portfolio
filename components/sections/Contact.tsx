import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { portfolioData } from "@/data/portfolioData";
import { telHref } from "@/lib/site";

export function Contact() {
  const { contact, resume } = portfolioData;
  const profiles = [
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
    { label: "LeetCode", href: contact.leetcode },
  ].flatMap(({ label, href }) => (href ? [{ label, href }] : []));

  return (
    <Section id="contact" title="Contact" layout="split">
      <p className="max-w-[40ch] text-xl leading-relaxed sm:text-2xl">{contact.invitation}</p>
      {contact.email || contact.phone || profiles.length > 0 ? (
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {contact.email ? (
            <Row name="Email">
              <TextLink href={`mailto:${contact.email}`} className="wrap-anywhere">
                {contact.email}
              </TextLink>
              <CopyButton value={contact.email} label="Copy email address" />
            </Row>
          ) : null}
          {contact.phone ? (
            <Row name="Phone">
              <TextLink href={telHref(contact.phone)}>{contact.phone}</TextLink>
            </Row>
          ) : null}
          {profiles.length > 0 ? (
            <Row name="Profiles">
              {profiles.map((profile) => (
                <TextLink key={profile.label} href={profile.href}>
                  {profile.label}
                </TextLink>
              ))}
            </Row>
          ) : null}
        </dl>
      ) : null}
      {resume ? (
        <div className="mt-8">
          <ButtonLink href={resume.src} download={resume.fileName}>
            Download resume
          </ButtonLink>
        </div>
      ) : null}
    </Section>
  );
}

function Row({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
      <dt className="font-semibold">{name}</dt>
      <dd className="flex flex-wrap items-center gap-x-6 gap-y-2">{children}</dd>
    </div>
  );
}
