import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/portfolio-data";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export async function GET() {
  // Primary: fetch directly from GitHub's official contributions fragment
  try {
    const res = await fetch(
      `https://github.com/users/${PROFILE.handle}/contributions`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      }
    );

    if (res.ok) {
      const html = await res.text();
      const dayRegex =
        /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
      const days: ContributionDay[] = [];
      let match: RegExpExecArray | null;

      while ((match = dayRegex.exec(html)) !== null) {
        const level = Number(match[2]) as 0 | 1 | 2 | 3 | 4;
        days.push({
          date: match[1],
          level,
          count: level === 0 ? 0 : level * 2,
        });
      }

      if (days.length > 0) {
        days.sort((a, b) => a.date.localeCompare(b.date));

        // Try to extract exact total from heading e.g. "123 contributions in the last year"
        const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in/i);
        const total = totalMatch
          ? Number(totalMatch[1].replace(/,/g, ""))
          : days.reduce((acc, d) => acc + d.count, 0);

        return NextResponse.json({ contributions: days, total });
      }
    }
  } catch {
    // Fall through to secondary source
  }

  // Secondary: jogruber API
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`,
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.contributions)) {
        return NextResponse.json({
          contributions: data.contributions,
          total: data.total?.lastYear ?? 0,
        });
      }
    }
  } catch {
    // Fall through
  }

  return NextResponse.json({ contributions: [], total: 0 });
}
