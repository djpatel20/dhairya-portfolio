import React from "react";
import {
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
import {
  BlurFadeIn,
  MagneticPill,
} from "@/components/motion-primitives";
import { HeroSection } from "@/components/hero-section";
import { GitHubActivity } from "@/components/github-activity";
import {
  EducationSection,
  ExperienceSection,
} from "@/components/experience-education";
import { DevVibeCard } from "@/components/dev-vibe-card";
import { PROFILE } from "@/lib/portfolio-data";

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
      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after">
        <BlurFadeIn>
          <header className="screen-line-after px-4 py-2">
            <h2 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
              About
            </h2>
          </header>

          <div className="px-4 py-4">
            <ul className="space-y-3 pl-4 font-mono text-sm leading-relaxed text-foreground list-disc">
              {PROFILE.aboutBullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            {/* Centered Interactive Dev Vibe / Currently Exploring Card */}
            <DevVibeCard />
          </div>
        </BlurFadeIn>
      </section>

      <HatchedDivider />

      {/* Connect Section */}
      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after">
        <BlurFadeIn delay={0.05}>
          <header className="screen-line-after px-4 py-2">
            <h2 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
              Connect
            </h2>
          </header>

          <div className="px-4 py-4">
            <div className="flex flex-wrap gap-3">
              {connectLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <MagneticPill
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="inline-flex h-9 items-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 text-xs font-medium text-foreground shadow-sm transition-all hover:border-foreground/30 hover:shadow-md"
                  >
                    <Icon className="size-3.5 text-foreground" />
                    <span>{item.label}</span>
                  </MagneticPill>
                );
              })}
            </div>
          </div>
        </BlurFadeIn>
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
        <div className="mx-auto max-w-2xl space-y-5">
          <QuoteIcon className="mx-auto size-10 text-zinc-300 dark:text-zinc-600 fill-current" />
          <blockquote className="text-xl sm:text-2xl font-medium italic leading-relaxed text-zinc-700 dark:text-zinc-300">
            &ldquo;{PROFILE.quote.text}&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3 text-sm font-semibold tracking-wider uppercase text-muted-foreground">
            <span className="h-[1px] w-8 bg-border" />
            <span>{PROFILE.quote.author}</span>
            <span className="h-[1px] w-8 bg-border" />
          </div>
        </div>
      </section>
    </>
  );
}
