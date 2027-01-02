import { NextResponse } from "next/server";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";
const LASTFM_ENDPOINT = "https://ws.audioscrobbler.com/2.0/";

interface SpotifyImage {
  url: string;
}

interface SpotifyArtist {
  name: string;
}

interface SpotifyTrack {
  name: string;
  artists: SpotifyArtist[];
  album: {
    name: string;
    images: SpotifyImage[];
  };
  external_urls: {
    spotify: string;
  };
}

interface LastFmTrack {
  name?: string;
  artist?: { "#text"?: string };
  album?: { "#text"?: string };
  image?: Array<{ "#text"?: string; size?: string }>;
  url?: string;
  "@attr"?: { nowplaying?: string };
  date?: { uts?: string };
}

async function fetchFromLastFm(apiKey: string, username: string) {
  const url = new URL(LASTFM_ENDPOINT);
  url.searchParams.set("method", "user.getrecenttracks");
  url.searchParams.set("user", username);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) return null;

  const data = (await res.json()) as {
    recenttracks?: { track?: LastFmTrack | LastFmTrack[] };
  };
  const rawTrack = data.recenttracks?.track;
  const track = Array.isArray(rawTrack) ? rawTrack[0] : rawTrack;
  if (!track?.name) return null;

  const isPlaying = track["@attr"]?.nowplaying === "true";
  const images = track.image ?? [];
  const albumImageUrl =
    images.find((i) => i.size === "extralarge")?.["#text"] ||
    images.find((i) => i.size === "large")?.["#text"] ||
    images[images.length - 1]?.["#text"] ||
    "";

  const syncedAt = isPlaying
    ? new Date().toISOString()
    : track.date?.uts
      ? new Date(Number(track.date.uts) * 1000).toISOString()
      : new Date().toISOString();

  return {
    configured: true,
    provider: "lastfm",
    isPlaying,
    title: track.name,
    artist: track.artist?.["#text"] ?? "",
    album: track.album?.["#text"] ?? "",
    albumImageUrl,
    songUrl: track.url ?? "",
    syncedAt,
  };
}

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string | null> {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { access_token?: string };
  return data.access_token ?? null;
}

function formatTrackResponse(
  track: SpotifyTrack,
  isPlaying: boolean,
  syncedAt: string
) {
  return {
    configured: true,
    provider: "spotify",
    isPlaying,
    title: track.name,
    artist: track.artists.map((a) => a.name).join(", "),
    album: track.album.name,
    albumImageUrl: track.album.images[0]?.url ?? "",
    songUrl: track.external_urls.spotify,
    syncedAt,
  };
}

export async function GET() {
  const lastFmKey = process.env.LASTFM_API_KEY;
  const lastFmUser = process.env.LASTFM_USERNAME;

  if (lastFmKey && lastFmUser) {
    try {
      const lastFmData = await fetchFromLastFm(lastFmKey, lastFmUser);
      if (lastFmData) {
        return NextResponse.json(lastFmData);
      }
      return NextResponse.json({
        configured: true,
        provider: "lastfm",
        isPlaying: false,
      });
    } catch {
      return NextResponse.json(
        { configured: true, provider: "lastfm", isPlaying: false },
        { status: 500 }
      );
    }
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json({
      configured: false,
      isPlaying: false,
    });
  }

  try {
    const accessToken = await getAccessToken(
      clientId,
      clientSecret,
      refreshToken
    );

    if (!accessToken) {
      return NextResponse.json(
        { configured: true, isPlaying: false, error: "Token refresh failed" },
        { status: 502 }
      );
    }

    const nowPlayingRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (nowPlayingRes.status === 200) {
      const nowPlaying = (await nowPlayingRes.json()) as {
        is_playing?: boolean;
        item?: SpotifyTrack | null;
      };

      if (nowPlaying.item) {
        return NextResponse.json(
          formatTrackResponse(
            nowPlaying.item,
            Boolean(nowPlaying.is_playing),
            new Date().toISOString()
          )
        );
      }
    }

    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (recentRes.ok) {
      const recentData = (await recentRes.json()) as {
        items?: Array<{ track?: SpotifyTrack; played_at?: string }>;
      };
      const latest = recentData.items?.[0];
      if (latest?.track) {
        return NextResponse.json(
          formatTrackResponse(
            latest.track,
            false,
            latest.played_at ?? new Date().toISOString()
          )
        );
      }
    }

    return NextResponse.json({
      configured: true,
      isPlaying: false,
    });
  } catch {
    return NextResponse.json(
      { configured: true, isPlaying: false, error: "Spotify fetch failed" },
      { status: 500 }
    );
  }
}
