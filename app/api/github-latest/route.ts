import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/portfolio-data";

export async function GET() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${PROFILE.handle}/repos?sort=pushed&per_page=1`,
      {
        headers: {
          "User-Agent": "dhairya-portfolio",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    const repos = (await res.json()) as Array<{
      name?: string;
      description?: string | null;
      html_url?: string;
      pushed_at?: string;
      language?: string | null;
    }>;

    const latest = repos[0];
    if (!latest?.name) {
      return NextResponse.json({ ok: false });
    }

    return NextResponse.json({
      ok: true,
      repo: latest.name,
      description: latest.description || null,
      language: latest.language || "TypeScript",
      url: latest.html_url || PROFILE.githubUrl,
      pushedAt: latest.pushed_at || new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
