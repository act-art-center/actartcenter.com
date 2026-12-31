import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { JsonLd } from "@/components/shared/JsonLd";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";
import { blogContent } from "@/lib/blog-content";
import { postSeo, referenceUrls } from "@/lib/post-seo";
import guides from "@/lib/post-guides.json";
import { SITE_URL } from "@/lib/constants";

const imageSizes: Record<string, {width: number; height: number}> = {"/images/blog/art-therapy-clinical-neuroscience-book-cover.jpg": {"width": 1000, "height": 1422},
  "/characters/therapist/two-women-walking-flowers-brush-transparent.webp": {"width": 988, "height": 1114},
  "/images/blog/the-rabbit-listened-korean-book-cover.jpg": {"width": 1210, "height": 1200},
  "/images/blog/art-therapy-sourcebook-book-cover.jpg": {"width": 398, "height": 500},
  "/images/blog/handbook-art-therapy-book-cover.jpg": {"width": 335, "height": 500},
  "/images/blog/person-centered-expressive-arts-book-cover.jpg": {"width": 317, "height": 400},
  "/images/blog/art-therapy-neuroscience-relationships-book-cover.jpeg": {"width": 300, "height": 453},
  "/characters/therapist/therapist-03-transparent.webp": {"width": 520, "height": 620},
  "/characters/artty/artty-camera.jpg": {"width": 570, "height": 734},
  "/characters/therapist/therapist-07-transparent.webp": {"width": 692, "height": 674},
  "/images/blog/art-based-supervision-book-cover.jpg": {"width": 500, "height": 742},
  "/images/blog/art-therapy-introduction-book-cover.jpg": {"width": 320, "height": 400},
  "/images/blog/self-in-picture-book-cover.jpg": {"width": 279, "height": 400},
  "/images/blog/pediatric-cancer-drawings-art-therapy-book-cover.jpg": {"width": 894, "height": 1200},
  "/characters/therapist/therapist-seated-pink-shirt-transparent.webp": {"width": 800, "height": 780},
  "/characters/actie/actie-holding-heart-transparent.webp": {"width": 560, "height": 610},
  "/characters/therapist/therapist-drawing-flower-transparent.webp": {"width": 672, "height": 692},
  "/characters/artty-watering-plant-transparent.webp": {"width": 650, "height": 650},
  "/characters/artty/artty-reading-book-transparent.webp": {"width": 574, "height": 770},
  "/characters/artty/artty-warm-cup-transparent.webp": {"width": 560, "height": 732},
  "/characters/artty/artty-jumping-cheer.jpg": {"width": 647, "height": 800},
  "/characters/artty/artty-clay-bear-transparent.webp": {"width": 580, "height": 618},
  "/characters/therapist/therapist-drawing-response-art-transparent.webp": {"width": 270, "height": 314},
  "/characters/artty/artty-listening-music.jpg": {"width": 568, "height": 764},
  "/characters/artty/artty-coffee-book.jpg": {"width": 637, "height": 800},
  "/characters/therapist/therapist-listening-session-transparent.webp": {"width": 708, "height": 676},
  "/characters/therapist/therapist-desk-writing-transparent.webp": {"width": 538, "height": 640},
  "/characters/actie/actie-stairs-goal-transparent.webp": {"width": 566, "height": 584},
  "/characters/actie/actie-self-hug-acceptance-transparent.webp": {"width": 526, "height": 576},
  "/characters/actie/actie-writing-desk-transparent.webp": {"width": 572, "height": 638},
  "/characters/actie/actie-walking-backpack-transparent.webp": {"width": 548, "height": 626},
  "/characters/actie/actie-values-notes-transparent.webp": {"width": 562, "height": 564}};
const editorial: Record<string, {q: string; answer: string; source: string; url: string}> = {
  "anxiety-art-therapy": {
    "q": "불안을 그림으로 표현하면 어떤 도움이 될까요?",
    "answer": "성인 대상 연구에서 시각예술치료를 받은 집단의 불안 점수가 더 낮았지만 근거의 확실성은 매우 낮았습니다. 이 글의 개별 활동에서 같은 효과를 기대할 수 있는지는 별개의 질문입니다.",
    "source": "Huang, W. 외 (2025) · 참고문헌의 Huang, Y.를 바로잡습니다.",
    "url": "https://doi.org/10.1111/jpm.70003"
  },
  "trauma-art-expression": {
    "q": "트라우마 미술치료 연구에서 확인된 변화는 무엇인가요?",
    "answer": "무작위 대조시험 21편을 종합한 연구에서 삶의 질 등 일부 지표는 나아졌지만, PTSD 증상의 집단 간 차이는 통계적으로 유의하지 않았습니다. 아래의 ‘일관된 효과’라는 표현은 PTSD 증상 전반에 적용하기 어렵습니다.",
    "source": "Maddox, G. A. 외 (2024) · 참고문헌의 Maddox, B. B.를 바로잡습니다.",
    "url": "https://doi.org/10.1002/cpp.3041"
  },
  "act-6-processes": {
    "q": "ACT 연구를 미술치료에 어떻게 적용할까요?",
    "answer": "수용전념치료 전반의 효과를 종합한 연구입니다. 여섯 과정이 서로를 강화한다는 설명과 각 미술 활동의 예시는 이론을 적용한 해석으로 구분해 읽어 주세요.",
    "source": "Gloster 외 (2020)",
    "url": "https://doi.org/10.1016/j.jcbs.2020.09.009"
  },
  "art-therapy-science": {
    "q": "그림을 그린 직후의 변화가 오래 이어질까요?",
    "answer": "건강한 성인 39명이 45분간 미술 활동을 한 뒤 코르티솔 수치가 평균적으로 낮아졌습니다. 대조군 없이 활동 직전과 직후를 비교한 연구여서 장기 치료 효과는 판단하기 어렵습니다.",
    "source": "Kaimal 외 (2016)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5004743/"
  },
  "winnicott-container-art-therapy": {
    "q": "홀딩과 담아내기는 어떻게 다른가요?",
    "answer": "위니캇의 홀딩은 한 사람을 지탱하는 돌봄 환경에, 비온의 담아내기는 감정이 생각할 수 있는 형태로 바뀌는 관계 과정에 초점을 둡니다. 글 제목의 컨테이너 개념은 비온과 연결되며, 종이를 그릇에 비유한 부분은 미술치료에 적용한 해석입니다.",
    "source": "비온, Learning from Experience · 서지",
    "url": "https://openlibrary.org/works/OL2149832W/Learning_from_experience"
  }
};
const descriptionFor = (post: BlogPost) => editorial[post.slug]?.answer ?? originalDescription(post);
const originalDescription = (post: BlogPost) =>
  post.slug === "art-therapy-clinical-neuroscience-book-review"
      ? "《Art Therapy and Clinical Neuroscience》는 창작 과정과 스트레스 반응의 관계를 다룹니다. 미술치료사가 찰흙을 누르는 손의 감각에 주목하는 이유를 살펴봅니다."
      : post.excerpt;

const guideFor = (slug: string) =>
  Object.hasOwn(guides, slug) ? guides[slug as keyof typeof guides] : undefined;

type Props = { params: Promise<{ slug: string }> };

function isoFromKoreanDate(s: string): string {
  const m = s.match(/(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/);
  if (!m) return new Date().toISOString().slice(0, 10);
  const [, y, mo, d] = m;
  return `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "글을 찾을 수 없습니다" };

  const url = `${SITE_URL}/blog/${post.slug}`;
  const { title, keywords } = postSeo(post);
  const publishedIso = isoFromKoreanDate(post.date);

  return {
    title,
    description: descriptionFor(post),
    keywords,
    authors: [{ name: post.author, url: `${SITE_URL}/team` }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: descriptionFor(post),
      url,
      images: [{
        url: post.image,
        ...imageSizes[post.image],
        alt: post.title,
      }],
      publishedTime: publishedIso,
      modifiedTime: publishedIso,
      authors: [`${SITE_URL}/team`],
      section: post.category,
      tags: keywords,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: descriptionFor(post),
      images: [post.image],
    },
  };
}

function buildBlogPostingSchema(post: BlogPost, content: string) {
  const { keywords, about } = postSeo(post);
  const citation = referenceUrls(content);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const isoDate = isoFromKoreanDate(post.date);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "블로그", item: `${SITE_URL}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.category,
            item: `${SITE_URL}/blog?category=${encodeURIComponent(post.category)}`,
          },
          { "@type": "ListItem", position: 4, name: post.title, item: url },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: descriptionFor(post),
        image: {
          "@type": "ImageObject",
          url: new URL(post.image, SITE_URL).href,
          ...imageSizes[post.image],
        },
        url,
        mainEntityOfPage: url,
        datePublished: isoDate,
        dateModified: isoDate,
        inLanguage: "ko-KR",
        articleSection: post.category,
        keywords,
        isAccessibleForFree: true,
        about,
        ...(citation.length ? { citation } : {}),
        author: {
          "@id": `${SITE_URL}/team#stella`,
          "@type": "Person",
          name: post.author,
          url: `${SITE_URL}/team`,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = blogContent[slug];
  const guide = guideFor(slug);
  const note = editorial[slug];
  const preferred = guide?.related ?? [];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug &&
    (preferred.includes(p.slug) || p.category === post.category))
    .sort((a, b) => (preferred.indexOf(a.slug) + 1 || Infinity) - (preferred.indexOf(b.slug) + 1 || Infinity))
    .slice(0, 2);
  const isoDate = isoFromKoreanDate(post.date);
  const bookCover = post.bookCover;
  const isPublisherBookCover = Boolean(bookCover);

  return (
    <>
      <JsonLd data={buildBlogPostingSchema(post, content ?? "")} />
      {/* Hero */}
      <section className="bg-paper py-12 lg:py-20">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <Breadcrumbs
                items={[
                  { name: "홈", href: "/" },
                  { name: "블로그", href: "/blog" },
                  { name: post.category, href: `/blog?category=${encodeURIComponent(post.category)}#all-posts` },
                  { name: post.title, href: `/blog/${post.slug}` },
                ]}
                emitJsonLd={false}
              />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight leading-tight">{post.title}</h1>
            <address className="mt-4 flex items-center gap-3 text-sm text-stone not-italic">
              <Link
                rel="author"
                href="/team#stella"
                className="hover:text-primary-500 transition-colors"
              >
                {post.author}
              </Link>
              <span aria-hidden="true">·</span>
              <time dateTime={isoDate}>{post.date}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} 읽기</span>
            </address>
          </div>
        </Container>
      </section>

      {/* Featured Image */}
      <div className={`relative w-full mx-auto px-6 -mt-2 ${isPublisherBookCover ? "max-w-md" : "max-w-4xl"}`}>
        <div className={`${isPublisherBookCover ? "rounded-2xl overflow-hidden bg-[#f4efe7] p-4" : "aspect-[21/9] rounded-2xl overflow-hidden bg-[#f4efe7] p-3"}`}>
          <div className={`${isPublisherBookCover ? "mx-auto flex max-w-[300px] flex-col overflow-hidden rounded-md bg-white" : `mx-auto flex h-full max-w-full aspect-square flex-col overflow-hidden rounded-md ${post.imageCopyrightEmbedded ? "bg-transparent" : "bg-white"}`}`}>
            <div
              className={isPublisherBookCover ? "relative" : "relative min-h-0 flex-1"}
              style={bookCover ? { aspectRatio: `${bookCover.width} / ${bookCover.height}` } : undefined}
            >
              <Image
                src={post.image}
                alt={`${post.title} 블로그 커버`}
                fill
                priority
                className="object-contain"
                sizes={isPublisherBookCover ? "(max-width: 640px) calc(100vw - 90px), 300px" : "(max-width: 896px) 42vw, 360px"}
              />
            </div>
            {isPublisherBookCover ? (
              <p className="shrink-0 bg-white px-3 pb-2 text-center text-[11px] leading-relaxed text-charcoal/55">
                <a
                  href={bookCover?.sourceUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="underline underline-offset-2 hover:text-primary-600"
                >
                  이미지 출처: {bookCover?.sourceLabel}
                </a>
              </p>
            ) : !post.imageCopyrightEmbedded ? (
              <p className="shrink-0 bg-white px-3 pb-2 text-right text-[11px] leading-relaxed text-charcoal/45">
                (c)ACT ART CENTER
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Content */}
      <SectionWrapper bg="paper" className="pt-12">
        <Container>
          {note && (
            <aside className="max-w-3xl mx-auto mb-10 rounded-xl bg-cream p-6 text-night" aria-label="편집자 주">
              <p className="text-sm font-semibold">편집자 주 · 근거와 해석</p>
              <h2 className="my-3 font-bold text-lg">{note.q}</h2>
              <p className="leading-relaxed">{note.answer}</p>
              <a className="inline-block mt-3 text-sm underline underline-offset-4" href={note.url}>{note.source}</a>
            </aside>
          )}
          <article className="max-w-3xl mx-auto">
            <div
              className="prose prose-lg prose-neutral max-w-none
                [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:mt-10 [&_h2]:mb-4
                [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3
                [&_p]:text-charcoal/80 [&_p]:leading-relaxed [&_p]:mb-5
                [&_ul]:space-y-2 [&_li]:text-charcoal/80
                [&_blockquote]:border-l-2 [&_blockquote]:border-primary-300 [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-charcoal/60
                [&_strong]:text-night [&_strong]:font-semibold
                [&_a]:text-primary-600 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-primary-300/60 [&_a]:decoration-1
                [&_a:hover]:text-primary-700 [&_a:hover]:decoration-primary-500
                [&_ul.references_a]:break-words [&_ul.references_a]:text-sm"
              dangerouslySetInnerHTML={{ __html: content || "<p>콘텐츠 준비 중입니다.</p>" }}
            />

            {/* Author box */}
            <div className="mt-16 p-6 bg-primary-50 rounded-xl flex items-start gap-5">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
                <Image src="/images/team-eunbyeol.jpg" alt="고은별" width={56} height={56} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-night font-semibold">
                  <Link href="/team" className="hover:text-primary-500 transition-colors">
                    {post.author}
                  </Link>
                </p>
                <p className="text-primary-500 text-sm">ACT ART CENTER 대표 · MA (박사과정)</p>
                <p className="mt-2 text-charcoal/60 text-sm leading-relaxed">
                  세 아이의 어머니이자 미술과 심리치료를 연결하는 전문가. 예술적 감수성과 임상적 통찰을 바탕으로 지속 가능한 심리적 성장을 돕는 미술치료를 지향합니다.
                </p>
              </div>
            </div>
          </article>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-20 max-w-3xl mx-auto">
              <h2 className="text-xl font-bold tracking-tight mb-6">관련 글</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rp) => (
                  <Link key={rp.slug} href={`/blog/${rp.slug}`}
                    className="group block bg-cream rounded-xl p-5 hover:bg-primary-50 transition-colors">
                    <span className="text-xs text-primary-500 font-medium">{rp.category}</span>
                    <h3 className="mt-1 text-night font-semibold group-hover:text-primary-500 transition-colors">{rp.title}</h3>
                    <p className="mt-2 text-charcoal/60 text-sm line-clamp-2">{guideFor(rp.slug)?.question ?? rp.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-16 max-w-3xl mx-auto text-center p-8 bg-primary-50 rounded-2xl">
            <p className="text-night font-semibold text-lg">미술치료가 궁금하신가요?</p>
            <p className="mt-2 text-charcoal/60 text-sm">첫 상담에서 맞춤 프로그램을 함께 설계합니다.</p>
            {guide && (
              <p className="mt-4 text-sm text-night">
                <Link href={guide.path} className="underline underline-offset-4 hover:text-primary-600">{guide.cta}</Link>
              </p>
            )}
            <Link href="/booking" className="mt-5 inline-flex items-center px-6 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-all">
              상담 예약하기
            </Link>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
