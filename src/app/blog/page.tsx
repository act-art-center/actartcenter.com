import BlogList from "./BlogList";
import { JsonLd } from "@/components/shared/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { BLOG_POSTS } from "@/lib/blog-data";

function isoFromKoreanDate(s: string): string {
  const m = s.match(/(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/);
  if (!m) return new Date().toISOString().slice(0, 10);
  const [, y, mo, d] = m;
  return `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

const blogIndexSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "블로그", item: `${SITE_URL}/blog` },
      ],
    },
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "ACT 미술치료 블로그",
      description: "미술치료의 과정과 연구, 미술치료사의 경험과 저서 리뷰.",
      url: `${SITE_URL}/blog`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "ko-KR",
      blogPost: BLOG_POSTS.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${SITE_URL}/blog/${post.slug}`,
        image: new URL(post.image, SITE_URL).href,
        datePublished: isoFromKoreanDate(post.date),
        author: {
          "@type": "Person",
          name: post.author,
          url: `${SITE_URL}/team`,
        },
      })),
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogIndexSchema} />
      <BlogList />
    </>
  );
}