import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { CursorTrail } from "@/components/motion/CursorTrail";
import { AmbientAudioPlayer } from "@/components/audio/AmbientAudioPlayer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PROFILE, SITE_URL } from "@/data/profile";
import { VERIFIED_SKILLS } from "@/data/skills";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sarthak Shaw | Aspiring Software Developer",
    template: "%s | Sarthak Shaw",
  },
  description:
    "Explore the portfolio of Sarthak Shaw, a Computer Science and Business Systems student at Academy of Technology (MAKAUT) in Hooghly, West Bengal, interested in software development, AI-powered applications and IoT.",
  keywords: [
    "Sarthak Shaw",
    "Sarthak Shaw portfolio",
    "Sarthak Shaw Hooghly",
    "Sarthak Shaw West Bengal",
    "Sarthak Shaw Academy of Technology",
    "Software Developer Hooghly",
    "B.Tech CSBS MAKAUT",
    "Aspiring Software Developer India",
    "AI Applications Developer",
    "IoT ESP32 MQTT",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Sarthak",
    lastName: "Shaw",
    username: PROFILE.handle,
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Sarthak Shaw — Portfolio",
    title: "Sarthak Shaw | Aspiring Software Developer",
    description:
      "Explore the portfolio of Sarthak Shaw, a Computer Science and Business Systems student interested in software development, AI-powered applications and IoT.",
    images: [
      {
        url: PROFILE.images.hero,
        width: 1024,
        height: 1024,
        alt: "Sarthak Shaw — Aspiring Software Developer in Hooghly, West Bengal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarthak Shaw | Aspiring Software Developer",
    description:
      "Explore the portfolio of Sarthak Shaw, a Computer Science and Business Systems student interested in software development, AI-powered applications and IoT.",
    images: [PROFILE.images.hero],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personId = `${SITE_URL}/#person`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.name,
        alternateName: [PROFILE.handle, "Sarthak Shaw Portfolio"],
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        email: PROFILE.email,
        telephone: PROFILE.phone,
        jobTitle: PROFILE.role,
        description:
          "Aspiring Software Developer and B.Tech Computer Science and Business Systems (CSBS) student at Academy of Technology (MAKAUT), based in Hooghly, West Bengal, India.",
        image: `${SITE_URL}${PROFILE.images.hero}`,
        homeLocation: {
          "@type": "Place",
          name: "Hooghly, West Bengal, India",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hooghly",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hooghly",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Hooghly" },
          { "@type": "City", name: "Kolkata" },
          { "@type": "State", name: "West Bengal" },
          { "@type": "Country", name: "India" },
        ],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: PROFILE.education.institution,
            sameAs: "https://aot.edu.in",
          },
          {
            "@type": "CollegeOrUniversity",
            name: PROFILE.education.university,
          },
        ],
        knowsAbout: [
          ...VERIFIED_SKILLS.map((s) => s.name),
          "Software Development",
          "Computer Science and Business Systems",
          "Artificial Intelligence Applications",
          "Connected IoT Systems",
        ],
        sameAs: [
          PROFILE.socials.github,
          PROFILE.socials.linkedin,
          PROFILE.socials.leetcode,
          PROFILE.socials.instagram,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Sarthak Shaw — Developer Portfolio",
        url: SITE_URL,
        inLanguage: "en-IN",
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Sarthak Shaw | Aspiring Software Developer",
        mainEntity: { "@id": personId },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#08090A] text-[#F4F5F3]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-[#C5F467] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#08090A]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <CursorTrail />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <AmbientAudioPlayer />
        </MotionProvider>
      </body>
    </html>
  );
}
