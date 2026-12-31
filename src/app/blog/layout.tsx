import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "미술치료 이야기 | ACT ART CENTER 블로그",
  description:
    "ACT ART CENTER의 미술치료 이야기입니다. 미술 매체와 표현 과정, 세션에서 만나는 마음의 변화, 쉬어 갈 수 있는 안전한 시간을 따뜻하게 나눕니다.",
  keywords: [
    "미술심리치료 블로그",
    "ACT 블로그",
    "미술치료 칼럼",
    "미술치료 효과",
    "ACT 6 프로세스",
    "마음챙김 미술치료",
  ],
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    type: "website",
    title: "미술치료 이야기 | ACT ART CENTER 블로그",
    description: "미술치료 안에서 만나는 마음의 변화와 표현의 과정을 나누는 글 모음.",
    url: `${SITE_URL}/blog`,
    images: [
      {
        url: "/og/blog.png",
        width: 1200,
        height: 630,
        alt: "미술치료 이야기 블로그",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "미술치료 이야기 | ACT ART CENTER 블로그",
    description: "미술치료 안에서 만나는 마음의 변화와 표현의 과정을 나눕니다.",
    images: ["/og/blog.png"],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
