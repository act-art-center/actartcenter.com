import assert from "node:assert/strict";
import test from "node:test";
import { blogContent } from "./blog-content.ts";
import { BLOG_POSTS } from "./blog-data.ts";
import { postSeo, referenceUrls } from "./post-seo.ts";

test("published subjects and book details match the articles", () => {
  for (const post of BLOG_POSTS) {
    const { about, keywords, title } = postSeo(post);
    assert.ok(about.length >= 2, post.slug);
    assert.ok(keywords.length && !keywords.includes("ACT"), post.slug);
    const book = about.find((item) => item["@type"] === "Book");
    if (post.category === "미술치료 저서 리뷰") assert.ok(book, post.slug);
    if (book) {
      const html = blogContent[post.slug];
      assert.ok(html.includes(book.name), post.slug);
      if ("isbn" in book && book.isbn) assert.ok(html.replace(/-/g, "").includes(book.isbn));
    }
    if (post.slug === "art-therapy-clinical-neuroscience-book-review") {
      assert.match(title, /임상신경과학.*Art Therapy and Clinical Neuroscience/);
      assert.ok(book && "editor" in book && book.editor?.length === 2);
    }
  }
});

test("citations only include distinct links in reference lists", () => {
  assert.deepEqual(referenceUrls(`
    <a href="https://example.org/inline">inline</a>
    <ul class="references"><li><a href="https://example.org/?a=1&amp;b=2">source</a></li></ul>
    <ul class="references"><li><a href="https://example.org/?a=1&amp;b=2">again</a></li></ul>
    <a href="https://example.org/footer">footer</a>`), ["https://example.org/?a=1&b=2"]);
  assert.deepEqual(referenceUrls(blogContent["scribble-art-therapy-present-self"]), []);
});
