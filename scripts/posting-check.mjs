import { createHash } from "node:crypto";
import { readFileSync, realpathSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import legacy from "./posting-legacy.json" with { type: "json" };

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = realpathSync(resolve(root, "public"));
const app = resolve(root, "src/app");
const text = value => typeof value === "string" && !!value.trim();
const evidenceText = value => text(value) && !/^(?:todo|tbd|pending|unknown|none|n\/a|false|미정|대기|<.*>)$/i.test(value.trim());
const hash = data => createHash("sha256").update(data).digest("hex");

function publicFile(path) {
  if (!/^\/(?!\/)[^\\?#\s%]+$/.test(path) || path.split("/").includes("..")) return;
  try {
    const file = realpathSync(resolve(publicDir, `.${path}`));
    if (file.startsWith(publicDir + sep) && statSync(file).isFile()) return file;
  } catch { /* Not a local asset. */ }
}

function validLink(value, slugs) {
  if (!text(value) || /[\s\\<>\p{Cc}]|%(?![\da-f]{2})/iu.test(value)) return false;
  if (!/^(?:\/(?!\/)|https:\/\/[^/])/i.test(value)) return false;
  const url = URL.parse(value, "https://actartcenter.com");
  if (!url || url.username || url.password || !url.hostname.includes(".")) return false;
  if (!/^(www\.)?actartcenter\.com\.?$/.test(url.hostname)) return true;
  const path = url.pathname.replace(/\/$/, "") || "/";
  if (publicFile(path)) return true;
  if (!/^\/[a-z0-9./-]*$/.test(path)) return false;
  if (path.startsWith("/blog/") && slugs.has(path.slice(6))) return true;
  return ["page.tsx", "route.ts"].some(name => statSync(resolve(app, `.${path}`, name), { throwIfNoEntry: false })?.isFile());
}

// ACT bodies use literal HTML. Require quoted attributes rather than guessing malformed targets.
function inspectBody(html, images, link, fail) {
  const tags = html.match(/<(?:a|img)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi) ?? [];
  if (tags.length !== (html.match(/<(?:a|img)\b/gi) ?? []).length) fail("malformed link/image tag");
  for (const tag of tags) {
    const attrs = new Map();
    const rest = tag.replace(/^<\w+|\/?\s*>$/g, "").replace(/\s+([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, (_, key, a, b) => {
      key = key.toLowerCase();
      if (attrs.has(key) || key === "srcset") fail(`unsupported link/image attribute ${key}`);
      attrs.set(key, a ?? b);
      return "";
    });
    if (rest.trim()) fail("invalid link/image attributes");
    if (/^<a\b/i.test(tag)) link(attrs.get("href"));
    else {
      images.add(attrs.get("src"));
      if (!text(attrs.get("alt"))) fail("missing image alt");
    }
  }
}

function verifyEvidence(record, revision, images, link, fail, warn) {
  if (!record) return fail(`missing evidence; revision ${revision}`);
  const { approval, research, privacy, humanReview, stages, search, followUp } = record;
  for (let i = 1; i <= 18; i++) {
    const key = String(i).padStart(2, "0");
    const item = stages?.[key];
    if (item?.status === "PASS" && evidenceText(item.ref)) continue;
    if ([7, 16].includes(i) && item?.status === "N/A" && evidenceText(item.reason)) continue;
    if ([2, 3, 4, 5, 7, 10, 13, 15, 16].includes(i) && item?.status === "WARNING" &&
        evidenceText(item.ref) && evidenceText(item.reason) && evidenceText(item.action)) {
      warn(`stage ${key}: review advisory`);
      continue;
    }
    fail(`stages ${key}: required evidence or unresolved failure`);
  }
  if (!evidenceText(search?.intent) || !evidenceText(search.keyword) || !evidenceText(search.source) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(search.date ?? "") || !["MEASURED", "NO_DATA"].includes(search.result) ||
      (search.result === "NO_DATA" && !evidenceText(search.reason)) ||
      (search.result === "MEASURED" && (!Number.isInteger(search.volume) || search.volume < 0))) fail("search evidence missing");
  if (!evidenceText(followUp?.owner) || !evidenceText(followUp.planRef)) fail("followUp: release and monitoring plan missing");
  if (!evidenceText(record.writer) || !evidenceText(record.auditBy) || record.writer.trim().toLowerCase() === record.auditBy.trim().toLowerCase()) fail("writer and auditBy: independent audit required");
  if (record.blockersCleared !== true) fail("blockersCleared: unresolved blockers");
  if (record.revision !== revision) fail(`stale evidence; revision ${revision}`);
  if (!["Henry Oh", "Stella Ko"].includes(approval?.by) || approval.copyAndImages !== true || !evidenceText(approval.ref)) fail("approval required");
  if (research?.verified !== true || !Array.isArray(research.sources) || !research.sources.length) fail("verified research required");
  else for (const source of research.sources) link(source, true);
  for (const path of images) {
    const asset = record.images?.[path];
    if (!evidenceText(asset?.source) || !evidenceText(asset?.rights)) fail(`images: source and rights required for ${path}`);
    else if (/[:/]/.test(asset.source)) link(asset.source, true);
  }
  if (privacy?.cleared !== true || !evidenceText(privacy.ref)) fail("privacy clearance required");
  if (humanReview?.passed !== true || !evidenceText(humanReview.reviewer) || !evidenceText(humanReview.ref)) fail("humanReview required");
}

export function checkPosts(posts, bodies, evidence) {
  const errors = [], warnings = [], revisions = {};
  const slugs = new Set(posts.map(post => post.slug));
  if (!posts.length) errors.push("empty post list");
  if (slugs.size !== posts.length) errors.push("duplicate slug");
  for (const slug of Object.keys(bodies)) if (!slugs.has(slug)) errors.push(`orphan body: ${slug}`);
  for (const post of posts) {
    const { slug } = post;
    const fail = reason => errors.push(`${slug || "(missing slug)"}: ${reason}`);
    if (!text(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      fail("invalid slug");
      continue;
    }
    for (const field of ["title", "author", "category", "date", "excerpt", "readTime"]) {
      if (!text(post[field])) fail(`missing ${field}`);
    }
    const html = Object.hasOwn(bodies, slug) ? bodies[slug] : null;
    if (!text(html) || !text(html.replace(/<!--[\s\S]*?-->|<[^>]*>|&nbsp;|&#160;|\u200b/gi, ""))) {
      fail("missing body");
      continue;
    }
    const link = (url, external = false) => {
      if (!validLink(url, slugs) || (external && !/^https:\/\//i.test(url))) fail(`invalid link: ${url}`);
    };
    if (post.bookCover) link(post.bookCover.sourceUrl, true);
    const images = new Set([post.image]);
    inspectBody(html, images, link, fail);
    const assets = [];
    for (const path of images) {
      const file = text(path) && publicFile(path);
      if (!file || !/\.(?:jpe?g|webp|avif|png|gif)$/i.test(path) || !statSync(file).size) fail(`missing/invalid image: ${path}`);
      else assets.push(hash(readFileSync(file)));
    }
    const revision = hash(JSON.stringify([post, html, assets]));
    revisions[slug] = revision;
    if (legacy[slug] === revision && !Object.hasOwn(evidence, slug)) warnings.push(`${slug}: legacy evidence exception`);
    else verifyEvidence(evidence[slug], revision, images, link, fail, reason => warnings.push(`${slug}: ${reason}`));
  }
  return { errors, warnings, revisions };
}
