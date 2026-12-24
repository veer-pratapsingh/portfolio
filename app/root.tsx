import type { Metadata, Viewport } from "next";
import { Antonio, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import type { Lang } from "./portfolio";

const antonio = Antonio({
  variable: "--font-display",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const site = "https://veer-pratap-singh-portfolio.vercel.app";

const copy = {
  en: {
    title: "Veer Pratap Singh — AI & Full-Stack Engineer",
    description:
      "LLM applications, retrieval and reranking, MLOps and IoT data pipelines. M.Sc. Data and Knowledge Engineering student in Magdeburg, open to Werkstudent roles.",
    path: "/",
    locale: "en_US",
  },
  de: {
    title: "Veer Pratap Singh — KI- & Full-Stack-Entwickler",
    description:
      "LLM-Anwendungen, Retrieval und Reranking, MLOps und IoT-Datenpipelines. M.Sc.-Student Data and Knowledge Engineering in Magdeburg, offen für Werkstudentenstellen.",
    path: "/de",
    locale: "de_DE",
  },
};

export function pageMetadata(lang: Lang): Metadata {
  const { title, description, path, locale } = copy[lang];
  const image = `${site}/og.jpg`;
  return {
    title,
    description,
    icons: { icon: "/favicon.svg" },
    alternates: {
      canonical: `${site}${path}`,
      languages: { en: `${site}/`, de: `${site}/de`, "x-default": `${site}/` },
    },
    openGraph: {
      title,
      description,
      locale,
      url: `${site}${path}`,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const viewport: Viewport = {
  themeColor: "#f5f5f3",
};

/** Shared by the two root layouts, so each language gets its own <html lang>. */
export function Root({ lang, children }: Readonly<{ lang: Lang; children: React.ReactNode }>) {
  return (
    <html lang={lang}>
      <body className={`${antonio.variable} ${dmMono.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
