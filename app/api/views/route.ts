import { NextResponse } from "next/server";

const BASE_VIEWS = 1427;

export async function POST() {
  try {
    const res = await fetch(
      "https://abacus.jasoncameron.dev/hit/dhairya-portfolio-djpatel20/views",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Counter API failed");
    const data = (await res.json()) as { value?: number };
    const total = BASE_VIEWS + (typeof data.value === "number" ? data.value : 1);
    return NextResponse.json({ views: total });
  } catch {
    return NextResponse.json({ views: BASE_VIEWS + 1 });
  }
}

export async function GET() {
  try {
    const res = await fetch(
      "https://abacus.jasoncameron.dev/get/dhairya-portfolio-djpatel20/views",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Counter API failed");
    const data = (await res.json()) as { value?: number };
    const total = BASE_VIEWS + (typeof data.value === "number" ? data.value : 1);
    return NextResponse.json({ views: total });
  } catch {
    return NextResponse.json({ views: BASE_VIEWS + 1 });
  }
}
