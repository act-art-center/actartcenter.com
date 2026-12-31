import type { BlogPost } from "./blog-data";

// Editorial subjects are distinct from search phrases such as “책 추천”.
const topics: Record<string, string[]> = {
  "art-therapy-clinical-neuroscience-book-review": ["미술치료와 임상신경과학", "치료적 관계"],
  "safety-neuroscience-art-therapy-reflection": ["미술치료와 정서적 안전", "신경가소성"],
  "the-rabbit-listened-art-therapist-reflection": ["미술치료사의 경청", "치료적 관계"],
  "art-therapy-sourcebook-review": ["미술치료의 원리", "그림 해석"],
  "handbook-of-art-therapy-case-dalley-review": ["미술치료의 치료적 관계", "미술치료실 환경"],
  "person-centered-expressive-arts-creative-connection-review": ["인간중심 표현예술치료", "창조적 연결"],
  "art-therapy-relational-neuroscience-review": ["미술치료와 관계신경과학", "공동 조절"],
  "scribble-art-therapy-present-self": ["난화 미술치료", "감정 표현"],
  "viewing-art-before-interpretation": ["미술치료 작품 감상", "그림 해석"],
  "art-therapy-emotion-regulation": ["미술치료와 정서 조절", "감정 표현"],
  "art-based-supervision-response-art-reflection": ["미술 기반 슈퍼비전", "반응작업"],
  "art-therapy-an-introduction-rubin-review": ["미술치료 이론", "미술치료 평가"],
  "self-in-picture-gisela-schmeer-review": ["정신역동 미술치료", "그림 속 자아"],
  "pediatric-cancer-drawings-art-therapy-susan-bach-review": ["소아암 미술치료", "아동 그림 해석"],
  "winnicott-container-art-therapy": ["비온의 담아내기", "위니캇의 홀딩"],
  "winnicott-holding-environment-art-therapy": ["위니캇의 안아주는 환경", "치료적 관계"],
  "pause-and-breathe-before-a-drawing": ["성인 미술치료", "정서 조절"],
  "art-therapy-media-helper-friends": ["미술치료 매체", "정서 표현"],
  "kramer-naumburg-art-therapy-perspectives": ["크레이머와 나움버그의 미술치료 이론", "Art as Therapy"],
  "grief-art-therapy-loss-recovery": ["애도 미술치료", "상실 회복"],
  "art-therapy-not-drawing-skill": ["미술치료와 그림 실력", "아동 미술치료"],
  "unfinished-drawing-art-therapy": ["미완성 그림과 정서 표현", "부모 상담"],
  "safe-paper-art-therapy-room": ["미술치료실의 안전한 표현 공간", "치료적 관계"],
  "child-lines-colors-art-therapy": ["아동 미술치료", "아이 그림의 선과 색"],
  "caregiver-fatigue-art-therapy": ["돌봄 피로", "자기돌봄"],
  "parent-words-for-child-drawing": ["그림 함께 보기", "작품 대화법"],
  "art-therapy-science": ["미술치료 효과", "코르티솔"],
  "act-6-processes": ["수용전념치료", "심리적 유연성"],
  "anxiety-art-therapy": ["불안 미술치료", "불안의 시각적 표현"],
  "mindfulness-drawing": ["마음챙김 드로잉", "몰입"],
  "trauma-art-expression": ["트라우마 미술치료", "페이싱"],
  "values-vision-board": ["가치 명료화", "비전 보드 만들기", "수용전념치료"],
};

const person = (name: string) => ({ "@type": "Person", name });

// Transcribed from each article's 책 정보. The handbook lists two bindings.
const books: Record<string, {
  name: string;
  isbn?: string;
  author?: ReturnType<typeof person>[];
  editor?: ReturnType<typeof person>[];
}> = {
  "art-therapy-clinical-neuroscience-book-review": {
    name: "Art Therapy and Clinical Neuroscience",
    isbn: "9781843108689",
    editor: [person("Noah Hass-Cohen"), person("Richard Carr")],
  },
  "the-rabbit-listened-art-therapist-reflection": {
    name: "가만히 들어주었어",
    isbn: "9788966351008",
    author: [person("Cori Doerrfeld")],
  },
  "art-therapy-sourcebook-review": {
    name: "The Art Therapy Sourcebook",
    isbn: "9780071468275",
    author: [person("Cathy A. Malchiodi")],
  },
  "handbook-of-art-therapy-case-dalley-review": {
    name: "The Handbook of Art Therapy",
    author: [person("Caroline Case"), person("Tessa Dalley")],
  },
  "person-centered-expressive-arts-creative-connection-review": {
    name: "인간중심 표현예술치료: 창조적 연결",
    isbn: "9788958323884",
    author: [person("Natalie Rogers")],
  },
  "art-therapy-relational-neuroscience-review": {
    name: "Art Therapy and the Neuroscience of Relationships, Creativity, and Resiliency: Skills and Practices",
    isbn: "9780393710748",
    author: [person("Noah Hass-Cohen"), person("Joanna Clyde Findlay")],
  },
  "art-based-supervision-response-art-reflection": {
    name: "미술 기반 미술치료 슈퍼비전: 이미지를 통한 치료적 통찰력 수련",
    isbn: "9788999722141",
    author: [person("Barbara J. Fish")],
  },
  "art-therapy-an-introduction-rubin-review": {
    name: "미술치료학 개론",
    isbn: "9788958912095",
    author: [person("Judith A. Rubin")],
  },
  "self-in-picture-gisela-schmeer-review": {
    name: "그림 속의 나: 미술치료에 나타나는 정신 역동적 관점",
    isbn: "9788975489853",
    author: [person("Gisela Schmeer")],
  },
  "pediatric-cancer-drawings-art-therapy-susan-bach-review": {
    name: "소아암 중환아의 그림과 미술치료",
    isbn: "9788999733215",
    author: [person("Susan Bach")],
  },
};

const searchTitles: Record<string, string> = {
  "safety-neuroscience-art-therapy-reflection": "미술치료에서 정서적 안전이 중요한 이유 | 치료사의 반응과 기다림",
  "the-rabbit-listened-art-therapist-reflection": "《가만히 들어주었어》 그림책 서평 | 미술치료사의 경청",
  "art-therapy-sourcebook-review": "《The Art Therapy Sourcebook》 서평 | 그림 실력과 미술치료",
  "handbook-of-art-therapy-case-dalley-review": "《The Handbook of Art Therapy》 서평 | 치료실의 세 번째 존재, 이미지",
  "person-centered-expressive-arts-creative-connection-review": "《인간중심 표현예술치료: 창조적 연결》 서평 | 안전한 관계와 표현",
  "art-therapy-relational-neuroscience-review": "미술치료와 관계 신경과학 | 감각과 창의성, 회복탄력성을 다룬 책",
  "viewing-art-before-interpretation": "그림을 함께 감상할 때 해석보다 먼저 건넬 질문",
  "art-therapy-emotion-regulation": "감정 조절과 미술치료 | 감정을 색과 형태로 표현하는 과정",
  "art-based-supervision-response-art-reflection": "미술치료 슈퍼비전과 반응작업 | 이미지를 통해 돌아본 치료 장면",
  "art-therapy-an-introduction-rubin-review": "주디스 루빈의 《미술치료학 개론》 서평 | 역사와 이론, 임상",
  "self-in-picture-gisela-schmeer-review": "《그림 속의 나》 서평 | 그림 속 자아를 읽는 정신역동적 관점",
  "pediatric-cancer-drawings-art-therapy-susan-bach-review": "《소아암 중환아의 그림과 미술치료》 서평 | 아이의 삶과 그림",
  "winnicott-container-art-therapy": "미술치료에서 마음을 담는다는 것 | 위니캇의 홀딩과 비온의 담아내기",
  "winnicott-holding-environment-art-therapy": "위니캇의 안아주는 환경과 미술치료 | 홀딩의 의미",
  "pause-and-breathe-before-a-drawing": "하루 끝 마음 그리기 | 그림 앞에서 잠시 쉬는 시간",
  "art-therapy-media-helper-friends": "미술치료 매체 선택 | 재료를 만나는 시간과 감각",
  "grief-art-therapy-loss-recovery": "애도 미술치료 | 상실의 마음을 색과 이미지로 표현하기",
  "art-therapy-not-drawing-skill": "그림을 잘 못 그려도 미술치료를 받을 수 있나요?",
  "unfinished-drawing-art-therapy": "아이의 미완성 그림을 바라보는 미술치료사의 시선",
  "safe-paper-art-therapy-room": "미술치료에서 빈 종이가 부담스러울 때 | 표현을 위한 공간",
  "child-lines-colors-art-therapy": "아이 그림의 선과 색 | 해석에 앞서 살펴볼 것",
  "caregiver-fatigue-art-therapy": "가족 돌봄으로 지친 마음을 색으로 표현하는 시간",
  "parent-words-for-child-drawing": "아이가 그림을 보여 줄 때 어떤 말을 건네면 좋을까요?",
  "act-6-processes": "수용전념치료(ACT)의 여섯 가지 핵심 과정과 미술치료",
  "anxiety-art-therapy": "불안을 그림으로 표현하기 | 미술치료 활동과 연구의 한계",
  "trauma-art-expression": "트라우마와 미술치료 | 안전한 속도와 연구 근거",
  "values-vision-board": "비전 보드 만들기 | 수용전념치료의 가치 탐색을 활용한 네 단계"
};

export function postSeo(post: BlogPost) {
  const subjects = topics[post.slug] ?? [post.title];
  const book = books[post.slug];
  const title = post.slug === "art-therapy-clinical-neuroscience-book-review"
    ? `미술치료와 임상신경과학 | 《${book.name}》 서평`
    : searchTitles[post.slug] ?? post.title;
  const keywords = [...new Set((post.seoKeywords ?? subjects).filter((term) => term !== "ACT ART CENTER"))];
  const about = [
    ...(book ? [{ "@type": "Book" as const, ...book }] : []),
    ...subjects.map((name) => ({ "@type": "Thing" as const, name })),
  ];
  return { title, keywords, about };
}

// Only the hand-authored reference lists, never inline links or cover credits.
export function referenceUrls(html: string) {
  const urls = new Set<string>();
  for (const list of html.matchAll(/<ul class="references">([\s\S]*?)<\/ul>/gi)) {
    for (const link of list[1].matchAll(/<a\b[^>]*?\shref=["'](https?:\/\/[^"'<>\s]+)["']/gi)) {
      urls.add(link[1].replace(/&amp;/g, "&"));
    }
  }
  return [...urls];
}
