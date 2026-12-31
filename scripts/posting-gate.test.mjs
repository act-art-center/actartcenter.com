import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import legacy from "./posting-legacy.json" with { type: "json" };
import { BLOG_POSTS } from "../src/lib/blog-data.ts";
import { blogContent } from "../src/lib/blog-content.ts";
import { checkPosts } from "./posting-check.mjs";

const post = { ...BLOG_POSTS[0], slug: "fixture-only" };
const body = '<p>Test article</p><a href="/booking">Booking</a>';
const check = (p = post, html = body, record) => checkPosts([p], { [p.slug]: html }, { [p.slug]: record });
const record = {
  revision: check().revisions[post.slug],
  approval: { by: "Henry Oh", copyAndImages: true, ref: "fixture-approval" },
  research: { verified: true, sources: ["https://doi.org/10.1000/182"] },
  images: { [post.image]: { source: post.bookCover.sourceUrl, rights: "fixture-license" } },
  privacy: { cleared: true, ref: "fixture-privacy" },
  humanReview: { passed: true, reviewer: "test-editor", ref: "fixture-review" },
};

test("baseline exceptions are revision-specific", () => {
  const result = checkPosts(BLOG_POSTS, blogContent, {});
  assert.equal(Object.keys(legacy).length, 32);
  assert.equal(result.warnings.length, BLOG_POSTS.filter(p => legacy[p.slug] === result.revisions[p.slug]).length);
  const original = BLOG_POSTS[0];
  assert.match(check(original, blogContent[original.slug] + "!").errors.join(), /evidence/);
});

test("prebuild entry point fails on an unreviewed addition without editing production files", () => {
  const result = spawnSync(process.execPath, ["--experimental-strip-types", "--input-type=module", "-e", `
    import { BLOG_POSTS } from "./src/lib/blog-data.ts";
    import { blogContent } from "./src/lib/blog-content.ts";
    BLOG_POSTS.push({ ...BLOG_POSTS[0], slug: "fixture-only" });
    blogContent["fixture-only"] = "<p>Test only</p>";
    await import("./scripts/posting-gate.mjs");
  `], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /fixture-only: missing evidence/);
});

test("complete evidence accepts only this revision", () => {
  assert.deepEqual(check(post, body, record).errors, []);
  assert.match(check(post, body + "!", record).errors.join(), /revision/);
  assert.match(check().errors.join(), /evidence/);
  for (const key of Object.keys(record)) {
    assert.match(check(post, body, { ...record, [key]: null }).errors.join(), new RegExp(key));
  }
});

test("structural errors are blocking independently of evidence", () => {
  assert.match(check({ ...post, slug: "" }).errors.join(), /slug/);
  assert.match(checkPosts([post, post], {}, {}).errors.join(), /duplicate/);
  assert.match(checkPosts([], { orphan: body }, {}).errors.join(), /orphan/);
  assert.match(checkPosts([post], {}, {}).errors.join(), /body/);
  assert.match(check(post, "<p>&nbsp;</p>").errors.join(), /body/);
  assert.match(check({ ...post, image: "/missing.jpg" }).errors.join(), /image/);
  assert.match(check(post, body + '<img src="/missing.jpg" alt="photo">').errors.join(), /image/);
  for (const url of ["javascript:void(0)", "//other.org", "https://", "/blog/no-post", "/bad", "https://actartcenter.com/bad", ""]) {
    assert.match(check(post, body + `<a href='${url}'>bad</a>`).errors.join(), /link/);
  }
});
