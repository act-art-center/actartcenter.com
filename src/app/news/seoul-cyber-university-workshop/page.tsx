import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

const title = "서울사이버대학교 재학생 대상 미술치료 워크숍 진행";
const description =
  "서울사이버대학교 재학생과 함께 미술 매체를 통한 자기 성찰과 표현, 서로의 이야기를 존중하는 미술치료 워크숍을 진행했습니다.";
const publishedAt = "2026-12-03";
const canonicalUrl = `${SITE_URL}/news/seoul-cyber-university-workshop`;

export const metadata: Metadata = {
  title: `${title} — ACT ART CENTER`,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "article",
    title: `${title} — ACT ART CENTER`,
    description,
    url: canonicalUrl,
    publishedTime: publishedAt,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary",
    title: `${title} — ACT ART CENTER`,
    description,
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: title,
  description,
  datePublished: publishedAt,
  dateModified: publishedAt,
  inLanguage: "ko-KR",
  mainEntityOfPage: canonicalUrl,
  author: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  articleSection: "센터소식",
};

export default function SeoulCyberUniversityWorkshopNews() {
  return (
    <>
      <JsonLd data={articleSchema} />
      <div className="bg-paper pt-6">
        <Container>
          <Breadcrumbs
            items={[
              { name: "홈", href: "/" },
              { name: "센터소식", href: "/news" },
              { name: title, href: "/news/seoul-cyber-university-workshop" },
            ]}
          />
        </Container>
      </div>

      <SectionWrapper bg="cream">
        <Container>
          <article className="mx-auto max-w-3xl rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal/60">
              <span className="rounded-full bg-primary-50 px-3 py-1 font-semibold text-primary-600">
                워크숍
              </span>
              <time dateTime={publishedAt}>2026.12.03</time>
            </div>
            <h1 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-night sm:text-3xl">
              {title}
            </h1>
            <div className="mt-8 space-y-5 text-base leading-8 text-charcoal/80">
              <p>
                ACT ART CENTER의 고은별 미술치료사는 2026년 11월 14일, 서울사이버대학교 재학생을 대상으로 미술치료 워크숍을 진행했습니다.
              </p>
              <figure>
                <Image
                  src="/images/news/seoul-cyber-university-workshop-wide.webp"
                  alt="서울사이버대학교 미술치료 워크숍 현장. 프로젝터 화면에 ‘나무가 모여 만드는 숲’과 ‘나를 발견하고, 서로의 존재로 숲을 이루다’가 보이고, 테이블에 나무 모형과 미술 매체가 놓여 있습니다."
                  width={783}
                  height={1280}
                  sizes="(max-width: 768px) calc(100vw - 3rem), 768px"
                  className="h-auto w-full rounded-xl"
                />
              </figure>
              <figure>
                <Image
                  src="/images/news/seoul-cyber-university-workshop-materials.webp"
                  alt="미술치료 워크숍 테이블에 놓인 나무 모형과 다양한 미술 매체"
                  width={1290}
                  height={2254}
                  sizes="(max-width: 768px) calc(100vw - 3rem), 768px"
                  className="h-auto w-full rounded-xl"
                />
              </figure>
              <p>
                이번 워크숍은 미술 매체를 통해 자신을 돌아보고, 각자의 경험을 저마다의 방식으로 표현해 보는 시간으로 진행됐습니다. 참여자마다 표현의 방식과 속도가 다르다는 점을 존중하고, 서로의 이야기에 귀 기울이는 태도를 중심에 두었습니다. 미술을 매개로 자기 경험을 살피는 일과 다른 사람의 시선을 만나는 일이 한자리에서 이어졌습니다.
              </p>
              <p>
                학생들과는 미술치료가 지닌 경험과 의미도 나누었습니다. 미술치료가 한 사람의 표현을 결과로만 바라보지 않고, 그 안에 담긴 경험과 의미를 함께 살펴가는 과정임을 돌아보며 미술치료가 지닌 가능성도 함께 생각해 보았습니다. 서로 다른 시선과 경험을 존중하며 나눈 뜻깊은 만남이었습니다.
              </p>
            </div>
            <div className="mt-8 rounded-xl border border-charcoal/10 bg-white p-5">
              <p className="mb-2 text-sm font-semibold text-charcoal/70">관련 기사</p>
              <a
                href="https://www.megaeconomy.co.kr/news/newsview.php?ncode=1065589557095270"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold leading-7 text-primary-700 underline decoration-primary-700/40 underline-offset-4 transition-colors hover:text-primary-600"
              >
                서울사이버대, 2027학년도 미술치료학과 신설…12월 신·편입생 모집
              </a>
              <p className="mt-1 text-sm text-charcoal/60">메가경제 · 2026년 11월 16일</p>
            </div>
            <div className="mt-10 border-t border-charcoal/10 pt-5">
              <Link
                href="/news"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-700 transition-colors hover:text-primary-600 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                센터소식 목록으로
              </Link>
            </div>
          </article>
        </Container>
      </SectionWrapper>
    </>
  );
}
