import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

const path = "/art-therapy/fertility";
const url = `${SITE_URL}${path}`;
const title = "난임 과정의 개인 미술치료";
const description =
  "난임 시술 결과를 기다리는 동안 느끼는 불안과 실망을 미술치료사와 함께 그림으로 표현하고 이야기합니다. 성인 1:1 미술치료 진행 방식과 비용, 첫 무료 상담을 안내합니다.";
const socialTitle = `${title} | ${SITE_NAME}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url,
    title: socialTitle,
    description,
    images: [{ url: "/og/default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: ["/og/default.png"],
  },
};

const waitingStudy = "https://doi.org/10.1093/humrep/deu093";
const groupStudy = "https://doi.org/10.1093/humrep/deq385";
const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url,
  name: title,
  description,
  inLanguage: "ko-KR",
  dateModified: "2026-12-30",
  about: { "@id": `${SITE_URL}/services/individual#service` },
  citation: [waitingStudy, groupStudy],
};

const linkStyle =
  "rounded-sm font-medium text-primary-600 underline underline-offset-4 hover:text-primary-800 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2";

export default function FertilityPage() {
  return (
    <div className="break-keep">
      <JsonLd data={pageSchema} />
      <SectionWrapper bg="paper">
        <Container className="max-w-3xl">
          <Breadcrumbs
            className="mb-8 text-sm text-charcoal/80"
            items={[
              { name: "홈", href: "/" },
              { name: "미술치료란?", href: "/art-therapy" },
              { name: title, href: path },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">{title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-night">
            시술 결과를 기다리며 날짜를 몇 번씩 세어 보는 날이 있습니다.
            좋은 소식을 기대하면서도 또 실망할까 봐 두려울 수 있어요.
          </p>
          <p className="mt-4 leading-loose text-charcoal/80">
            개인 미술치료에서는 이렇게 서로 다른 마음을 색과 선으로 표현하고,
            미술치료사와 함께 그림을 보며 이야기를 나눕니다. 시술에 관한 이야기는 편한 만큼만 들려주세요.
          </p>
        </Container>
      </SectionWrapper>

      <SectionWrapper bg="cream">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">색종이 한 장으로 시작하는 미술치료</h2>
          <p className="mt-5 leading-loose text-charcoal/80">
            오늘 마음에 드는 색종이 한 장을 고르는 것부터 시작해도 됩니다.
            예를 들어, 결과를 기다리는 나에게 해 주고 싶은 말을 종이에 적고 그 옆에 색종이를 찢어 붙여 볼 수 있어요.
          </p>
          <p className="mt-4 leading-loose text-charcoal/80">
            미술치료사는 종이를 붙이면서 어떤 생각이 들었는지, 지금은 어느 부분에 눈길이 가는지 묻습니다.
            말하고 싶은 만큼만 나누고, 잠시 멈추거나 그림을 그대로 두어도 됩니다.
          </p>
          <Link href="/services/individual" className={`${linkStyle} mt-4 inline-flex min-h-11 items-center`}>
            성인 1:1 개인 미술치료의 진행 과정과 미술 매체 보기
          </Link>
        </Container>
      </SectionWrapper>

      <SectionWrapper bg="paper">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">기다리는 동안의 불안과 미술치료 연구</h2>
          <p className="mt-5 leading-loose text-charcoal/80">
            <a href={waitingStudy} className={linkStyle}>Ockhuijsen 등(2014)의 무작위 대조 연구</a>에서
            체외수정 시술을 받은 여성들은 치료 시작 전보다 이식 후 결과를 기다릴 때 더 큰 불안을 느꼈다고 답했습니다.
            이 연구에서 평가한 방법은 상황을 긍정적으로 다시 바라보는 연습이었습니다.
          </p>
          <p className="mt-4 leading-loose text-charcoal/80">
            <a href={groupStudy} className={linkStyle}>Hughes와 da Silva(2011)의 예비 연구</a>는
            난임을 겪는 여성 21명이 집단 미술치료에 참여하기 전과 후를 비교했습니다.
            대조군이 없었고, 불안 점수의 변화는 통계적으로 유의하지 않았습니다.
            이 결과만으로 개인 미술치료가 불안을 줄인다고 결론 내릴 수 없습니다.
          </p>
          <p className="mt-5 font-medium leading-relaxed text-night">
            미술치료는 난임 과정에서 겪는 마음의 어려움을 다루며, 난임 진료나 시술을 대신하지 않습니다.
          </p>
        </Container>
      </SectionWrapper>

      <SectionWrapper bg="primary" className="py-16 lg:py-16">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">첫 상담은 30분간 무료입니다</h2>
          <p className="mt-4 leading-loose">
            첫 상담에서는 미술치료가 어떻게 진행되는지 궁금한 점부터 물어보세요.
            성인 개인 미술치료는 한 회기에 50분이며, 비용은 개인별로 달라 상담 후 안내합니다.
          </p>
          <p className="mt-4 break-keep leading-relaxed">예약할 때 ‘관심 프로그램’에서 ‘개인 미술치료’를 선택해 주세요.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/booking" className="inline-flex min-h-11 items-center rounded-lg bg-white px-6 py-3 font-semibold text-primary-600 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              첫 무료 상담 예약하기
            </Link>
            <Link href="/pricing" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              미술치료 비용 안내 보기
            </Link>
          </div>
        </Container>
      </SectionWrapper>
    </div>
  );
}
