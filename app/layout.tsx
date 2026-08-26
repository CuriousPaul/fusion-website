import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const TITLE = "Fusion Korea | 부부가 서로를 다시 발견하는 3일";
const DESCRIPTION =
  "사랑, 대화, 친밀감, 그리고 앞으로의 삶. Fusion은 부부가 일상에서 잠시 벗어나 서로를 다시 발견하고, 함께 살아갈 다음 시간을 설계하는 3일간의 부부 워크숍입니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Fusion Korea",
  keywords: [
    "부부 워크숍",
    "부부 관계 프로그램",
    "부부 대화",
    "결혼 관계",
    "부부 리트릿",
    "marriage workshop Korea",
    "Fusion Korea",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ko_KR",
    siteName: "Fusion Korea",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf7ef",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
