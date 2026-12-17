import test from "node:test";
import assert from "node:assert/strict";
import { canonicalYouTubeChannel, reviewChannel } from "../lib/channel-review.ts";

const valid = "https://www.youtube.com/@example";
test("accepts only public YouTube channel forms", () => {
  assert.equal(canonicalYouTubeChannel(" https://youtube.com/@example/ "), valid);
  assert.ok(canonicalYouTubeChannel("https://www.youtube.com/channel/UC" + "a".repeat(22)));
  for (const invalid of ["https://youtube.com.evil.test/@example","https://x.com/example","http://www.youtube.com/@example","https://password@youtube.com/@example","https://youtube.com/watch?v=video","https://youtube.com/@example?secret=one","https://youtube.com/@example#private"]) {
    assert.equal(canonicalYouTubeChannel(invalid), null);
  }
});
test("missing attestations block readiness, complete attestations are never approval", () => {
  const base = { channelUrl: valid, brandAccount: true, ownerConsent: true, rightsDocumented: true };
  assert.equal(reviewChannel({...base, ownerConsent: false}).status, "incomplete");
  assert.equal(reviewChannel(base).status, "manual-review-required");
});
