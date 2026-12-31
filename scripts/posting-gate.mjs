import { existsSync } from "node:fs";
import { BLOG_POSTS } from "../src/lib/blog-data.ts";
import { blogContent } from "../src/lib/blog-content.ts";
import { checkPosts } from "./posting-check.mjs";
import guides from "../src/lib/post-guides.json" with { type: "json" };
import evidence from "../docs/posting-evidence.json" with { type: "json" };
import legacy from "./posting-legacy.json" with { type: "json" };

if (Object.keys(legacy).length !== 32) throw new Error("Expected 32 frozen legacy revisions");
const { errors, warnings } = checkPosts(BLOG_POSTS, blogContent, evidence);
const slugs = new Set(BLOG_POSTS.map(p => p.slug));
for (const post of BLOG_POSTS) {
  const guide = guides[post.slug];
  if (!guide?.question?.trim() || !guide.cta?.trim() || !/^\/[a-z0-9/-]+$/.test(guide.path) ||
      !existsSync(`src/app${guide.path}/page.tsx`) || new Set(guide.related).size !== guide.related?.length ||
      !guide.related?.length || guide.related.some(s => !slugs.has(s) || s === post.slug)) {
    errors.push(`${post.slug}: check src/lib/post-guides.json`);
  }
}
for (const warning of warnings) console.warn(`[posting] WARN ${warning}`);
for (const error of errors) console.error(`[posting] ERROR ${error}`);
console.log(`[posting] ${BLOG_POSTS.length} posts, ${warnings.length} warnings, ${errors.length} errors`);
if (errors.length) process.exitCode = 1;
