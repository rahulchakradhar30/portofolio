import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pop-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-pop-body",
  display: "swap",
});
import CookieConsent from "./components/CookieConsent";
import { MotionProvider } from "./components/MotionProvider";
import AppShell from "./components/AppShell";
import DevtoolsGuard from "./components/DevtoolsGuard";
import ThemeBackground from "./components/ThemeBackground";
import { PortfolioContentProvider } from "./components/PortfolioContentProvider";
import { NavigationProvider } from "./components/NavigationContext";
import { SITE_URL, SITE_NAME, PRIMARY_NAME, NAME_VARIATIONS, getGlobalJsonLdGraph } from "@/app/lib/seoSchemas";
import serverFirebaseHelpers from "@/app/lib/firebaseServer";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import type { PortfolioContent } from "@/app/lib/types";

export const dynamic = "force-dynamic";

// Explicit viewport export — required by Next.js 14+ for themeColor and other viewport controls
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#fdfbf7",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rahul Chakradhar | AI/ML Engineer & Full Stack Developer",
    template: `%s | ${SITE_NAME}`,
  },
  description: "Portfolio of Rahul Chakradhar — AI/ML student, Full Stack Developer, and Creative Technologist building AI-powered digital products, web experiences, and innovative technology projects.",
  applicationName: SITE_NAME,
  authors: [{ name: PRIMARY_NAME, url: SITE_URL }],
  creator: PRIMARY_NAME,
  publisher: PRIMARY_NAME,
  keywords: [
    ...NAME_VARIATIONS,
    "AI Engineer",
    "Full Stack Developer",
    "AI/ML Engineer",
    "Software Developer",
    "Student Researcher",
    "Rahul Chakradhar Portfolio",
    "Next.js Portfolio",
    "React Engineer",
    "TypeScript Developer",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/api/favicon", type: "image/png" },
    ],
    apple: [{ url: "/favicon.ico" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Rahul Chakradhar | AI/ML Engineer & Full Stack Developer",
    description: "Portfolio of Rahul Chakradhar — AI/ML student, Full Stack Developer, and Creative Technologist building AI-powered digital products, web experiences, and innovative technology projects.",
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        // Absolute URL required for OG image crawlers to fetch reliably
        url: `${SITE_URL}/api/og`,
        width: 1200,
        height: 630,
        alt: `${PRIMARY_NAME} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Chakradhar | AI/ML Engineer & Full Stack Developer",
    description: "Portfolio of Rahul Chakradhar — AI/ML student, Full Stack Developer, and Creative Technologist building AI-powered digital products, web experiences, and innovative technology projects.",
    site: "@rahulchakradhar",
    creator: "@rahulchakradhar",
    // Absolute URL required for Twitter card image crawlers
    images: [`${SITE_URL}/api/og`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalJsonLd = getGlobalJsonLdGraph();
  let initialContent: PortfolioContent | null = null;
  try {
    const raw = (await serverFirebaseHelpers.getPortfolioContent()) as PortfolioContent | null;
    if (raw) {
      initialContent = JSON.parse(JSON.stringify(raw)) as PortfolioContent;
    }
  } catch (err) {
    console.error("RootLayout: failed to preload portfolio content:", err);
  }
  const initialThemeMode = getActiveThemeMode(initialContent?.themeConfig);

  return (
    <html
      lang="en"
      data-theme-mode={initialThemeMode}
      className={`h-full antialiased ${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Script id="theme-mode-init" strategy="beforeInteractive">
          {`(function(){try{if(location.pathname.indexOf('/admin')===0){delete document.documentElement.dataset.themeMode;return;}var m=localStorage.getItem('portfolio_theme_mode');if(m==='popart'||m==='spatial'||m==='paper'){document.documentElement.dataset.themeMode=m;}}catch(e){}})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <PortfolioContentProvider initialContent={initialContent}>
          <MotionProvider>
            <ThemeBackground />
            <DevtoolsGuard />
            <NavigationProvider>
              <AppShell>{children}</AppShell>
            </NavigationProvider>
            <CookieConsent />
          </MotionProvider>
        </PortfolioContentProvider>
      </body>
    </html>
  );
}
