import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { RoleItem } from "@/components/experience/role-item";
import { GitHubActivity } from "@/components/home/github-activity";
import { SectionHeader } from "@/components/home/section-header";
import { FOCUS } from "@/components/site/styles";
import { TechGroups, TechRow } from "@/components/home/tech-groups";
import { SiteShell } from "@/components/site/site-shell";
import { AI_SECTION, ESIGNA, STACK_ASIDE, STACK_GROUPS } from "@/config/home";
import { EXPERIENCE_ROLES } from "@/config/experience";
import { SITE_INFO, SITE_PATHS, SOCIAL_IMAGE, USER } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${USER.fullName} | ${USER.jobTitle}` },
  description: SITE_INFO.description,
  alternates: { canonical: "/" },
  openGraph: { title: USER.fullName, description: SITE_INFO.description, url: "/", type: "profile", images: [SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title: USER.fullName, description: SITE_INFO.description, images: [SOCIAL_IMAGE] },
};

/** The homepage shows the BuildShip role only (owner's call); /experience has the rest. */
const LATEST_ROLE = EXPERIENCE_ROLES.find((role) => role.id === "buildship")!;

export default function Home() {
  return (
    <SiteShell nameIsHeading>
      {/* esigna, in the same entry format as Experience: mark, name, meta on the right, indented body. */}
      <section aria-labelledby="built-heading" style={{ "--stagger": 1 } as React.CSSProperties} className="animate-enter">
        <SectionHeader id="built-heading" title="Things I've built" />

        <article className="flex items-start gap-4">
          <Image src={ESIGNA.icon} alt="" width={36} height={36} className="mt-0.5 size-9 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold tracking-tight">
                <a href={ESIGNA.url} target="_blank" rel="noopener" className={`group inline-flex items-center gap-1 rounded-sm ${FOCUS}`}>
                  <span className="decoration-foreground/30 underline-offset-4 group-hover:underline">{ESIGNA.name}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </a>
              </h3>
              <p className="text-sm text-muted-foreground tabular-nums">{ESIGNA.dates}</p>
            </div>
            <p className="text-sm text-muted-foreground tabular-nums">
              <span className="font-medium text-foreground">{ESIGNA.revenue}</span> {ESIGNA.revenueLabel}, {ESIGNA.usage}
            </p>

            <p className="mt-4 max-w-[62ch] text-[15px] text-pretty">{ESIGNA.description}</p>

            {/* The editor, at the full width of the entry: big enough to read, framed like the other surfaces. */}
            <div className="mt-5 overflow-hidden rounded-xl bg-muted shadow-border">
              <Image
                src={ESIGNA.screenshot}
                alt={ESIGNA.screenshotAlt}
                width={ESIGNA.screenshotWidth}
                height={ESIGNA.screenshotHeight}
                priority
                sizes="(min-width: 1280px) 660px, (min-width: 1024px) 580px, calc(100vw - 92px)"
                className="block h-auto w-full"
              />
            </div>

            {/* Full width under the body so the marks get one calm line on desktop, not a cramped wrap. */}
            <div className="mt-8">
              <p className="text-sm text-muted-foreground">
                Used by people at <span className="font-medium text-foreground tabular-nums">{ESIGNA.usedBy.count}</span> companies, including
              </p>
              {/* One ink per logo, drawn through the file as a mask, so the row reads as a line of type in either theme.
                  One line from xl; a 4×2 grid in between so no logo is left alone on a row. */}
              <ul aria-label="Companies where people use esigna" className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4 sm:grid sm:grid-cols-4 sm:gap-y-5 xl:flex xl:flex-nowrap xl:justify-between xl:gap-x-4">
                {ESIGNA.usedBy.companies.map((company) => {
                  const mask = `url(/projects/companies/${company.file}.svg) center / contain no-repeat`;
                  return (
                    <li key={company.name} className="shrink-0">
                      <span
                        role="img"
                        aria-label={company.name}
                        className="block bg-muted-foreground/75"
                        style={{ height: company.height, aspectRatio: company.aspect, mask, WebkitMask: mask }}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </article>
      </section>

      {/* AI gets its own section: the daily agentic workflow, then what ships to users. */}
      <section aria-labelledby="ai-heading">
        <SectionHeader id="ai-heading" title="Building with AI" />
        <p className="mb-6 max-w-[60ch] text-[15px] text-pretty">{AI_SECTION.intro}</p>
        <dl className="flex flex-col gap-5">
          <TechRow label={AI_SECTION.workflow.label} tech={AI_SECTION.workflow.tech} />
          {AI_SECTION.split.map((row) => (
            <div key={row.label} className="grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm text-muted-foreground sm:pt-0.5">{row.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <li key={item} className="rounded-full border border-border px-2.5 py-0.5 text-[13px] text-muted-foreground">{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          <div className="grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-sm text-muted-foreground">{AI_SECTION.shipped.label}</dt>
            <dd>
              <ul className="flex max-w-[60ch] flex-col gap-2.5">
                {AI_SECTION.shipped.items.map((item) => (
                  <li key={item.title} className="text-sm text-pretty text-muted-foreground">
                    <span className="font-medium text-foreground">{item.title}.</span> {item.body}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <TechRow label={AI_SECTION.builtWith.label} tech={AI_SECTION.builtWith.tech} />
        </dl>
      </section>

      {/* Most recent role only, same entry as /experience; the full history lives there. */}
      <section aria-labelledby="experience-heading">
        <SectionHeader id="experience-heading" title="Experience" link={{ href: SITE_PATHS.experience, label: "Full experience" }} />
        <RoleItem role={LATEST_ROLE} detailed />
      </section>

      <GitHubActivity />

      <section aria-labelledby="stack-heading">
        <SectionHeader id="stack-heading" title="Stack" />
        <TechGroups groups={STACK_GROUPS} />
        {/* The punchline under the stack: lined up with the chips, closed by default. */}
        <details className="disclosure group mt-4 sm:ml-[calc(8.5rem+1rem)]">
          <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-md text-sm text-muted-foreground italic transition-colors duration-150 hover:text-foreground sm:min-h-0 [&::-webkit-details-marker]:hidden ${FOCUS}`}>
            {STACK_ASIDE.summary}
            <ChevronDown
              aria-hidden
              className="size-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <div className="flex max-w-[60ch] flex-col gap-2 pt-2 text-sm text-pretty text-muted-foreground">
            {STACK_ASIDE.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </details>
      </section>
    </SiteShell>
  );
}
