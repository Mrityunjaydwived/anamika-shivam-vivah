import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Rozha_One,
  Amita,
  Tiro_Devanagari_Hindi,
  Noto_Sans_Devanagari,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import messages from "@/messages/hi.json";
import { WeddingProvider } from "@/context/WeddingContext";
import { RoyalFireworks } from "@/components/effects/RoyalFireworks";
import { FloatingFlowerPetals } from "@/components/wedding/FloatingFlowerPetals";
import "./globals.css";

const rozha = Rozha_One({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-rozha",
  preload: true,
  display: "swap",
});

const amita = Amita({
  weight: ["400", "700"],
  subsets: ["devanagari"],
  variable: "--font-amita",
  preload: true,
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-tiro",
  preload: true,
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  preload: true,
  display: "swap",
});

export const metadata: Metadata = {
  title: messages.meta.title,
  description: messages.meta.description,
  openGraph: {
    title: messages.meta.title,
    description: messages.meta.description,
    locale: "hi_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      className={`${rozha.variable} ${amita.variable} ${tiro.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <NextIntlClientProvider locale="hi" messages={messages}>
          <WeddingProvider>
            <RoyalFireworks />
            <FloatingFlowerPetals />
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center text-[#A31631]">
                  शुभ विवाह आमंत्रण...
                </div>
              }
            >
              {children}
            </Suspense>
          </WeddingProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
