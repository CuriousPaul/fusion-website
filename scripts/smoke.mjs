#!/usr/bin/env node
/**
 * Fusion Korea — deterministic smoke check.
 * Verifies required conversion / privacy / share / FAQ phrases in the
 * page source, plus the prerendered build output when it exists.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const sourceChecks = [
  {
    file: "app/page.tsx",
    label: "conversion copy",
    phrases: [
      "우리 둘을 위한 3일 알아보기",
      "배우자에게 보내기",
      "결혼에 문제가 생길 때까지",
      "신청하기",
      "Fusion Korea",
    ],
  },
  {
    file: "app/page.tsx",
    label: "privacy copy",
    phrases: ["프라이버시와 존중", "나눔은 자발적", "아닙니다"],
  },
  {
    file: "app/page.tsx",
    label: "program & journey copy",
    phrases: ["다시 듣기", "다시 보기", "다시 함께 그리기", "강의를 듣는 세미나가 아닙니다"],
  },
  {
    file: "app/page.tsx",
    label: "FAQ scope",
    phrases: ["기혼 부부", "통역", "치료", "11월 12일부터 14일까지", "한 명만 참가"],
  },
  {
    file: "app/page.tsx",
    label: "honest testimonial labelling",
    phrases: ["해외 Fusion 참가자", "의역"],
  },
  {
    file: "app/components.tsx",
    label: "share implementation",
    phrases: [
      "navigator.share",
      "clipboard.writeText",
      "우리 둘이 한번 같이 보면",
      "배우자에게 보내기",
    ],
  },
  {
    file: "app/components.tsx",
    label: "application details dialog",
    phrases: ["신청하기", "토스뱅크 1002-4710-6716", "펀더멘탈", "서울 강남 부근", "https://www.payapp.kr/L/z4jo29", "카카오톡으로 문의하기", "CuriousPaul", "/kakao-curiouspaul-qr.jpg"],
  },
  {
    file: "app/globals.css",
    label: "Korean typography rules",
    phrases: ["word-break: keep-all", "Pretendard"],
  },
  {
    file: "app/layout.tsx",
    label: "metadata",
    phrases: ["부부가 서로를 다시 발견하는 3일", 'lang="ko"'],
  },
];

const buildChecks = [
  {
    file: join(".next", "server", "app", "index.html"),
    label: "prerendered HTML",
    phrases: [
      "우리 둘을 위한 3일 알아보기",
      "배우자에게 보내기",
      "프라이버시와 존중",
      "결혼한 지 얼마 안 됐는데",
      "아닙니다",
    ],
  },
];

const compact = (text) => text.replace(/\s+/g, "");
let failed = 0;

for (const check of [...sourceChecks, ...buildChecks]) {
  const path = join(root, check.file);
  if (!existsSync(path)) {
    if (check === buildChecks[0]) {
      console.log(`~ skip  ${check.label}: ${check.file} not found (run npm run build first)`);
      continue;
    }
    console.error(`✗ fail  ${check.label}: missing file ${check.file}`);
    failed += 1;
    continue;
  }
  const haystack = compact(readFileSync(path, "utf8"));
  const missing = check.phrases.filter((phrase) => !haystack.includes(compact(phrase)));
  if (missing.length > 0) {
    console.error(`✗ fail  ${check.label}: missing → ${missing.join(" | ")}`);
    failed += missing.length;
  } else {
    console.log(`✓ pass  ${check.label} (${check.phrases.length} phrases) — ${check.file}`);
  }
}

if (failed > 0) {
  console.error(`\nSmoke check FAILED: ${failed} missing item(s).`);
  process.exit(1);
}
console.log("\nSmoke check passed: conversion, privacy, share, FAQ, and honesty copy are all present.");
