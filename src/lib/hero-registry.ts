/**
 * Hero / 대표 이미지 중앙 레지스트리.
 *
 * 모든 페이지의 hero · 블로그 포스트 대표 이미지 · 주요 섹션 이미지를
 * 이곳에서 관리해서 cross-page duplicate 를 방지합니다.
 *
 * 사용 원칙:
 * - 새 페이지 · 블로그 포스트 추가 시 이곳에 항목을 반드시 추가.
 * - 중복 체크는 `scripts/audit-heroes.mjs` 로 빌드 전 실행
 *   (`npm run audit:heroes`).
 * - URL 은 실존 Unsplash URL 또는 자체 `/public` asset 경로만 등록.
 *   허구 Unsplash photo ID 금지.
 * - 서비스 카드 썸네일 (`constants.ts` SERVICES_ALL) 과 서비스 상세
 *   페이지 hero 가 같은 ID 를 공유하는 것은 설계상 허용 — 이곳에 등록하지
 *   않음으로써 audit 에서 제외됨.
 */

export type HeroSlot = {
  /** 페이지·포스트·섹션 식별자 (kebab-case). */
  id: string;
  /** 경로 (예: `/team`, `/blog/values-vision-board`, `/#philosophy`). */
  page: string;
  /** 절대 URL 또는 `/public` asset 경로. */
  imageUrl: string;
  /** 의미 있는 alt text (한국어). */
  imageAlt: string;
  /** 이미지 유형. */
  category: "page" | "blog" | "section";
};

/**
 * URL 에서 query string 제거 후 정규화된 키를 반환.
 * 동일 photo-id 를 서로 다른 `?w=` · `?q=` 로 불러도 중복으로 판정.
 */
export function normalizeImageKey(url: string): string {
  return url.split("?")[0];
}

export const HERO_REGISTRY = [
  {
    id: "blog-scribble-art-therapy-finding-a-path",
    page: "/blog/scribble-art-therapy-finding-a-path",
    imageUrl: "/characters/artty/artty-writing-desk.jpg",
    imageAlt: "책상 앞에서 연필을 든 아티",
    category: "blog",
  },
  {
    id: "news",
    page: "/news",
    imageUrl: "/characters/artty-welcome-transparent.webp",
    imageAlt: "두 팔을 벌려 반기는 아티",
    category: "page",
  },
  // ── Top-level pages ───────────────────────────────────────────────
  {
    id: "team",
    page: "/team",
    imageUrl: "/characters/therapist/therapist-calm-counseling-transparent.webp",
    imageAlt: "책을 펼쳐 든 미술치료사 Stella",
    category: "page",
  },
  {
    id: "pricing",
    page: "/pricing",
    imageUrl: "/characters/acttie-laptop-transparent.webp",
    imageAlt: "노트북으로 비용 안내를 살펴보는 ACTIE",
    category: "page",
  },
  {
    id: "act-approach",
    page: "/act-approach",
    imageUrl: "/characters/actie/actie-telescope-transparent.webp",
    imageAlt: "망원경으로 먼 곳을 바라보는 ACTIE",
    category: "page",
  },
  {
    id: "faq",
    page: "/faq",
    imageUrl: "/characters/artty-thoughtful-transparent.webp",
    imageAlt: "턱에 손을 대고 생각하는 ARTTY",
    category: "page",
  },
  {
    id: "blog-hub",
    page: "/blog",
    imageUrl: "/characters/acttie-reading-transparent.webp",
    imageAlt: "책을 읽는 ACTIE",
    category: "page",
  },
  {
    id: "services-hub",
    page: "/services",
    imageUrl: "/characters/session/adult-individual-art-therapy-transparent.webp",
    imageAlt: "미술치료사와 참여자가 함께 그림을 그리는 모습",
    category: "page",
  },

  {
    id: "characters",
    page: "/characters",
    imageUrl: "/characters/twins-together-transparent.webp",
    imageAlt: "손을 잡고 나란히 선 ACTIE와 ARTTY",
    category: "page",
  },

  // ── Home page sections ────────────────────────────────────────────
  {
    id: "home-philosophy",
    page: "/#philosophy",
    imageUrl: "/characters/artty-paint-transparent.webp",
    imageAlt: "큰 붓을 들고 있는 ARTTY",
    category: "section",
  },

  // ── Blog posts (BLOG_POSTS in src/lib/blog-data.ts) ──────────────
  {
    id: "blog-art-therapy-science",
    page: "/blog/art-therapy-science",
    imageUrl: "/characters/therapist/therapist-desk-writing-transparent.webp",
    imageAlt: "미술치료 효과의 과학적 근거",
    category: "blog",
  },
  {
    id: "blog-act-6-processes",
    page: "/blog/act-6-processes",
    imageUrl: "/characters/actie/actie-stairs-goal-transparent.webp",
    imageAlt: "ACT의 6가지 핵심 프로세스",
    category: "blog",
  },
  {
    id: "blog-anxiety-art-therapy",
    page: "/blog/anxiety-art-therapy",
    imageUrl: "/characters/actie/actie-self-hug-acceptance-transparent.webp",
    imageAlt: "불안을 그림으로 표현하기",
    category: "blog",
  },
  {
    id: "blog-mindfulness-drawing",
    page: "/blog/mindfulness-drawing",
    imageUrl: "/characters/actie/actie-writing-desk-transparent.webp",
    imageAlt: "마음챙김 드로잉: 현재에 머무르기",
    category: "blog",
  },
  {
    id: "blog-trauma-art-expression",
    page: "/blog/trauma-art-expression",
    imageUrl: "/characters/actie/actie-walking-backpack-transparent.webp",
    imageAlt: "트라우마와 미술 표현의 관계",
    category: "blog",
  },
  {
    id: "blog-values-vision-board",
    page: "/blog/values-vision-board",
    imageUrl: "/characters/actie/actie-values-notes-transparent.webp",
    imageAlt: "가치 탐색: 비전 보드 만들기",
    category: "blog",
  },
] as const satisfies readonly HeroSlot[];

export function heroImage(id: (typeof HERO_REGISTRY)[number]["id"]) {
  const slot = HERO_REGISTRY.find((item) => item.id === id);
  if (!slot) throw new Error(`Unknown hero: ${id}`);
  return { imageSrc: slot.imageUrl, imageAlt: slot.imageAlt };
}

/**
 * 중복 가드 — 빌드 시 또는 audit script 에서 import 해서 호출.
 * duplicate imageUrl 발견 시 Error throw.
 */
export function assertNoDuplicateHeroes(): void {
  const seen = new Map<string, string>();
  for (const slot of HERO_REGISTRY) {
    const key = normalizeImageKey(slot.imageUrl);
    const prior = seen.get(key);
    if (prior) {
      throw new Error(
        `[hero-registry] Duplicate image: ${key} used by "${prior}" AND "${slot.id}"`,
      );
    }
    seen.set(key, slot.id);
  }
}
