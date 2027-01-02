import React from "react";
import { Award } from "lucide-react";
import { HatchedDivider } from "@/components/grid-primitives";
import { CERTIFICATIONS } from "@/lib/portfolio-data";

export default function CertificationsPage() {
  return (
    <>
      <HatchedDivider />

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-3">
        <h1 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
          Certifications
        </h1>
      </section>

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-4">
        <p className="font-mono text-sm leading-relaxed text-muted-foreground">
          Verified certifications and technical specializations across cloud
          infrastructure, AI fundamentals, and object-oriented programming.
        </p>
      </section>

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 space-y-3"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                  <Award className="size-4" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-medium leading-snug text-foreground">
                    {cert.title}
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <span className="rounded-md border border-border bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {cert.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
