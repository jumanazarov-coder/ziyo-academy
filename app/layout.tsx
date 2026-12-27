import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ziyo Academy — IELTS va IT kurslari",
  description:
    "6 oyda IELTS 7.0+ yoki zamonaviy IT kasbini egallang. Ziyo Academy: IELTS Intensive, Frontend & AI dasturlash va grafik dizayn. Bepul sinov darsi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-ink">{children}</body>
    </html>
  );
}
