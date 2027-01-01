# ACT blog release gate

## 14단계 필수 검사 — 대표·본문 이미지 전체

신규·수정·복구하는 모든 블로그, 가이드, 콘텐츠에 적용하며 과거의 상충하는 이미지 선호보다 우선합니다. 모든 사진을 개별 판정합니다.

- [ ] **선정:** Korea.net(KOCIS 또는 Wikimedia Commons의 KOCIS 원작)과 Unsplash의 실사 사진 중 주제에 가장 적합한 것을 고릅니다. 한국 생활·문화·기관·지역 맥락은 Korea.net부터 검토합니다. AI 생성 일러스트와 권리 불명 자료는 제외합니다.
- [ ] **권리:** 개별 원본 페이지에서 작가·원본 URL·라이선스 명칭과 버전·근거 URL·확인일·상업적 사용과 변경 허용을 검증합니다. CC BY-SA 2.0은 저작자·출처·라이선스·변경 사항을 표시하고 적용되는 동일조건을 준수합니다. 공공누리 1유형도 개별 조건을 확인합니다. 비상업·변경금지는 제외합니다. Unsplash도 실사와 작가·원본 URL·이용 조건·상표권·초상권을 따로 확인합니다. 민감한 맥락에서 사진 속 사람이 당사자인 듯 암시하지 않습니다.
- [ ] **출처:** 본문 사진 바로 아래 작은 회색 글씨로 작가·출처·필수 라이선스 및 변경 표시를 제공합니다. 충분한 대비를 확보하고 빨간 링크와 기본 밑줄은 제거합니다. 밑줄은 hover에만 표시하고 키보드 포커스 윤곽은 유지합니다.
- [ ] **변환:** 원본을 그대로 게시하지 않습니다. 확대 없이 반응형 폭(예: 1600/960/480px)으로 WebP 또는 AVIF를 만들고 CDN/R2에 업로드합니다. `srcset`, `sizes`, 문맥에 맞는 `alt`, 가로·세로를 설정합니다.
- [ ] **일치:** `og:image` = 본문 대표 이미지 = 허브(`/blog/` 등) 썸네일. 다른 해상도여도 동일 원본 ID인지 확인합니다. 모바일·PC에서 실제 선택된 파일, 잘림, 응답 상태와 Content-Type을 검사합니다.
- [ ] **수치 및 증빙:** 모든 글의 PR/감사 기록에 사진별 아래 항목을 남깁니다. 각 파생 URL에 실제 GET을 반복해 캐시 응답 헤더와 HIT/MISS 횟수를 기록합니다. 헤더 부재는 미확인이며 0으로 간주하지 않습니다. 원본과 변환본의 용량은 바이트로 구분합니다.

```text
글 URL | 사진 ID·위치 | 선정 이유 | 원본 URL | 작가 | 라이선스·근거 URL·확인일 | 변경·동일조건 | 상표·초상 검토
원본 포맷·B | 변환 폭px·포맷·B | CDN URL | 측정시각 | 요청 수 | HIT 수 | MISS 수 | 기타·헤더 | alt·srcset·캡션 | OG·대표·허브 대조 | 검토자
```

**차단:** 부적합·미확인·증빙 누락은 FAIL입니다. 적합한 대체 사진을 찾을 때까지 발행을 보류합니다. 게시 전 CDN과 미리보기에서 검사하고 19단계에서 운영본을 재확인합니다. 자동 검사만으로 사진의 권리와 적합성을 통과 처리하지 않습니다.


For each post add `question`, `related` (one or two other slugs), `cta` and local `path` in `src/lib/post-guides.json`. Verify question fidelity and add article-specific topics in `src/lib/post-seo.ts`. Use Node 22.13+ or 24.

Use the project Node 22 runtime and `npm run build` (direct `next build` skips npm lifecycle hooks). Run `npm run prebuild` for the offline check alone and `node --experimental-strip-types --test scripts/posting-gate.test.mjs` for regression tests. No new packages or external requests.

Only the 32 exact article revisions frozen at `cd09092fcff1f975ed6d043f9bb78789040899f3` may omit evidence, with a warning per exception. Never regenerate `scripts/posting-legacy.json` as part of publishing. Structural errors always fail. Removing a post requires removing its body and incoming links. New and changed posts need an entry keyed by slug in `docs/posting-evidence.json`. The failing check prints the revision digest of metadata, literal body and local image bytes. Resolve structural errors first, then obtain review and approval for that exact revision.

Required record (replace every placeholder, not a grant of approval):

```json
{
  "<slug>": {
    "revision": "<digest>",
    "writer": "<writer ID>", "auditBy": "<independent reviewer ID>", "blockersCleared": false,
    "search": {"keyword":"<keyword>", "intent":"<intent>", "date":"YYYY-MM-DD", "source":"<research ID>", "result":"NO_DATA", "reason":"<why no data>"},
    "followUp": {"owner":"<post-release owner>", "planRef":"<plan ID>"},
    "stages": {
      "01": {
        "status": "FAIL",
        "ref": ""
      },
      "02": {
        "status": "FAIL",
        "ref": ""
      },
      "03": {
        "status": "FAIL",
        "ref": ""
      },
      "04": {
        "status": "FAIL",
        "ref": ""
      },
      "05": {
        "status": "FAIL",
        "ref": ""
      },
      "06": {
        "status": "FAIL",
        "ref": ""
      },
      "07": {
        "status": "FAIL",
        "ref": ""
      },
      "08": {
        "status": "FAIL",
        "ref": ""
      },
      "09": {
        "status": "FAIL",
        "ref": ""
      },
      "10": {
        "status": "FAIL",
        "ref": ""
      },
      "11": {
        "status": "FAIL",
        "ref": ""
      },
      "12": {
        "status": "FAIL",
        "ref": ""
      },
      "13": {
        "status": "FAIL",
        "ref": ""
      },
      "14": {
        "status": "FAIL",
        "ref": ""
      },
      "15": {
        "status": "FAIL",
        "ref": ""
      },
      "16": {
        "status": "FAIL",
        "ref": ""
      },
      "17": {
        "status": "FAIL",
        "ref": ""
      },
      "18": {
        "status": "FAIL",
        "ref": ""
      }
    },
    "approval": { "by": "<authorized approver>", "copyAndImages": true, "ref": "<approval record ID>" },
    "research": { "verified": true, "sources": ["<primary source HTTPS URL>"] },
    "images": {
      "/images/blog/<file>.webp": { "source": "<original asset ID or HTTPS URL>", "rights": "<license or permission record ID>" }
    },
    "privacy": { "cleared": true, "ref": "<privacy review ID>" },
    "humanReview": { "passed": true, "reviewer": "<editor ID>", "ref": "<review ID>" }
  }
}
```

See Publishing-V2.1.md for stages 01–20. Only mark blockersCleared true when verified. Each PASS needs ref. WARNING needs ref, reason and action (02–05, 07, 10, 13, 15, 16 only); N/A requires reason (07 or 16 only). MEASURED requires integer volume; NO_DATA requires a reason. 19/20 are post-release checks, never pre-approved.

Use `Stella Ko` or `Henry Oh` only after verifying explicit authorization for final copy and images. Record each distinct hero and inline asset. Keep private messages, case details, consent forms and credentials out of the repository; use opaque references to controlled records. Reviewers must verify those records, research quality, editorial accuracy, privacy and rights independently. The gate checks declarations, not their truth.

Use quoted HTML attributes, local raster images with inline alt text, root-relative links to actual pages, files or posts, and HTTPS external URLs. The gate checks local files and routes, not remote availability, fragments, image decoding or rendered appearance. Check these separately before release.
