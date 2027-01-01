import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  Phone,
  Quote as QuoteIcon,
} from "lucide-react";
import {
  DotMatrixBanner,
  GitHubIcon,
  HatchedDivider,
  LinkedInIcon,
} from "@/components/grid-primitives";
import { HeroSection } from "@/components/hero-section";
import { GitHubActivity } from "@/components/github-activity";
import {
  EducationSection,
  ExperienceSection,
} from "@/components/experience-education";
import { PROFILE, PROJECTS } from "@/lib/portfolio-data";

export default function HomePage() {
  const connectLinks = [
    { label: "GitHub", href: PROFILE.githubUrl, icon: GitHubIcon, external: true },
    { label: "LinkedIn", href: PROFILE.linkedinUrl, icon: LinkedInIcon, external: true },
    { label: "Mail", href: `mailto:${PROFILE.email}`, icon: Mail, external: false },
    { label: "Phone", href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`, icon: Phone, external: false },
    { label: "Resume", href: PROFILE.resumeUrl, icon: FileText, external: true },
  ];

  return (
    <>
      <DotMatrixBanner />

      <HeroSection />

      <HatchedDivider />

      {/* About Section */}
      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-6">
        <h2 className="mb-4 font-sans text-2xl sm:text-3xl font-semibold tracking-tight">About</h2>

        <ul className="space-y-3 pl-4 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 list-disc">
          {PROFILE.aboutBullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        {/* Centered Focus Card (matching jdhruv.dev's Spotify card layout) */}
        <div className="mt-7 flex flex-col items-center">
          <div className="w-full max-w-sm">
            <Link
              href="/projects"
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm transition-colors hover:border-foreground/30"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                  <Code2 className="size-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    <span>{PROFILE.nowBuilding.label}</span>
                  </div>
                  <p className="truncate text-sm font-medium text-foreground">
                    {PROFILE.nowBuilding.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {PROFILE.nowBuilding.subtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </Link>
            <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {PROJECTS.length} FEATURED PROJECTS
            </span>
          </div>
        </div>
      </section>

      <HatchedDivider />

      {/* Connect Section */}
      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-6">
        <h2 className="mb-4 font-sans text-2xl sm:text-3xl font-semibold tracking-tight">Connect</h2>

        <div className="flex flex-wrap gap-2.5">
          {connectLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-1.5 text-xs sm:text-sm text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary/80"
              >
                <Icon className="size-4 text-muted-foreground" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </section>

      <HatchedDivider />

      <GitHubActivity />

      <HatchedDivider />

      <ExperienceSection />

      <HatchedDivider />

      <EducationSection />

      <HatchedDivider />

      {/* Quote Section */}
      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-6 py-12 text-center">
        <div className="mx-auto max-w-xl space-y-5">
          <QuoteIcon className="mx-auto size-8 text-muted-foreground/50 fill-muted-foreground/20" />
          <blockquote className="text-xl sm:text-2xl font-medium italic leading-relaxed text-foreground">
            &ldquo;{PROFILE.quote.text}&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3 font-mono text-xs tracking-widest text-muted-foreground">
            <span className="h-[1px] w-8 bg-border" />
            <span>{PROFILE.quote.author}</span>
            <span className="h-[1px] w-8 bg-border" />
          </div>
        </div>
      </section>
    </>
  );
}
