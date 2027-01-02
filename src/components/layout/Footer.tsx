import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import {
  ABOUT_LINKS,
  CONNECT_LINKS,
  CONTACT,
  RESOURCE_LINKS,
  SERVICES_ALL,
} from "@/lib/constants";

/**
 * 사이트맵형 Footer (4 컬럼).
 *
 * 디자인 토큰 준수:
 * - design.md §2 "No-Line Rule": 컬럼 구분선 금지 → `bg-night` 단일 surface.
 * - design.md §4 "Ambient Shadow": 별도 그림자 없음, tonal layering만 사용.
 * - design.md §6 "Don't use 1px dividers — use background color change or 48px gap".
 *   → 컬럼 사이는 gap(32px/48px)으로 분리, 저작권 줄은 `border-t`를 쓰지 않고
 *   `bg-white/5` 배경 띠로 대체해 No-Line 규칙 준수.
 *
 * Orphan 페이지 해소 (A2 감사):
 * - `/contact` → Connect 컬럼 + brand 블록 주소 클릭.
 * - `/gallery` → About + Resources 두 곳에서 노출.
 */
export function Footer() {
  return (
    <footer className="bg-night text-stone pt-16 lg:pt-20">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8 lg:gap-x-10">
          {/* Brand — mobile: 전체 폭, desktop: 2 컬럼 */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <Logo className="w-8 h-8" invert />
              <span className="font-[var(--font-display)] text-xl">ACT ART CENTER</span>
            </Link>
            <p className="mt-4 text-sm text-stone/60 leading-relaxed">
              <span className="block whitespace-nowrap font-bold text-white">액트 아트 센터 / 한국 수용전념미술치료 연구소</span>
              <span className="block whitespace-nowrap">미술치료를 중심으로 ACT(수용전념치료)를 통합한</span>
              <span className="block">미술심리치료 연구기관</span>
            </p>

            {/* Address — clickable to /contact so visitors can find the map */}
            <Link
              href="/contact"
              className="mt-6 block text-xs text-stone/50 hover:text-stone/80 transition-colors max-w-[28ch] leading-relaxed"
            >
              {CONTACT.address}
              <span className="block mt-1 text-stone/40">오시는 길 보기 →</span>
            </Link>
          </div>

          {/* Column 1: 서비스 (7개) */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide mb-4">서비스</h3>
            <ul className="space-y-2.5">
              {SERVICES_ALL.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                  >
                    {/* Footer에서는 간결한 라벨 — titleEn 대신 한글 축약 사용 */}
                    {footerLabel(service.id)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: 센터 소개 */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide mb-4">센터 소개</h3>
            <ul className="space-y-2.5">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 리소스 */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide mb-4">리소스</h3>
            <ul className="space-y-2.5">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: 연결 */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide mb-4">연결</h3>
            <ul className="space-y-2.5">
              {CONNECT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="min-w-0 [overflow-wrap:anywhere] text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${CONTACT.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone/70 hover:text-white transition-colors leading-snug"
                >
                  Instagram {CONTACT.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Medical/YMYL disclaimer + crisis resource — site-wide (health content safe-harbor) */}
      <div className="mt-16 bg-white/[0.04]">
        <Container>
          <p className="pt-6 text-xs leading-relaxed text-stone/45 max-w-3xl">
            본 웹사이트의 콘텐츠는 일반적인 정보 제공을 위한 것이며, 의학적 진단이나 정신건강 치료를 대체하지 않습니다. ACT ART CENTER는 의료기관이 아닙니다. 위기 상황이거나 즉각적인 도움이 필요하시면 정신건강 위기상담전화{" "}
            <a href="tel:1577-0199" className="underline underline-offset-2 hover:text-stone/75 transition-colors">1577-0199</a>
            (24시간) 또는 119, 가까운 응급실을 이용해 주세요.
          </p>
          {/* Copyright band — surface shift (No-Line Rule §6) */}
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone/40">
            <p>&copy; {new Date().getFullYear()} ACT ART CENTER. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="hover:text-stone/70 transition-colors">
                개인정보처리방침
              </Link>
              <Link href="/contact" className="hover:text-stone/70 transition-colors">
                오시는 길
              </Link>
              <Link href="/booking" className="hover:text-stone/70 transition-colors">
                상담 예약
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

/**
 * Footer 내 서비스 라벨 — 컬럼 폭 제약으로 축약.
 * `SERVICES_ALL`의 full title이 너무 길어 2줄 wrap되는 것을 방지.
 */
function footerLabel(id: string): string {
  switch (id) {
    case "individual":
      return "개인 미술치료";
    case "group":
      return "그룹 프로그램";
    case "child":
      return "아동·청소년 미술치료";
    case "online":
      return "온라인 미술치료";
    case "protective":
      return "보호·의료 환경 미술치료";
    case "emotional":
      return "정서·트라우마 미술치료";
    case "depth":
      return "심층 탐색 미술치료";
    default:
      return id;
  }
}
