export type ReviewInput = {
  channelUrl: string;
  brandAccount: boolean;
  ownerConsent: boolean;
  rightsDocumented: boolean;
};

export function canonicalYouTubeChannel(raw: string): string | null {
  const value = raw.trim();
  if (!value || value.length > 256) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" || !["youtube.com", "www.youtube.com"].includes(parsed.hostname)
      || parsed.username || parsed.password || parsed.port || parsed.search || parsed.hash) return null;
    if (!/^\/(?:@[A-Za-z0-9._-]{3,30}|channel\/UC[A-Za-z0-9_-]{22})\/?$/.test(parsed.pathname)) return null;
    return "https://www.youtube.com" + parsed.pathname.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function reviewChannel(input: ReviewInput) {
  const channelUrl = canonicalYouTubeChannel(input.channelUrl);
  const missing = [
    ...(!channelUrl ? ["Provide a public YouTube channel URL or handle URL."] : []),
    ...(!input.brandAccount ? ["Confirm the channel uses a YouTube Brand Account."] : []),
    ...(!input.ownerConsent ? ["Confirm the current owner’s written consent."] : []),
    ...(!input.rightsDocumented ? ["Document rights to the channel’s videos, music, and branding."] : []),
  ];
  return { channelUrl, missing, status: missing.length ? "incomplete" : "manual-review-required" } as const;
}
