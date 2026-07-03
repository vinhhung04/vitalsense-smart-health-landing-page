import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const siteUrl = "https://vitalsense.example.com";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "VitalSense | Smart Health Tracker for Modern Living",
  description:
    "Discover VitalSense, a modern smart health tracker that monitors sleep, heart rate, stress, SpO2, and daily wellness with AI-powered insights.",
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: "VitalSense Smart Health Tracker",
    description:
      "Track your health intelligently with real-time wellness insights, advanced sensors, and a beautiful companion app.",
    url: siteUrl,
    siteName: "VitalSense",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "VitalSense smart health tracker preview"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "VitalSense Smart Health Tracker",
    description:
      "Track your health intelligently with real-time wellness insights, advanced sensors, and a beautiful companion app.",
    images: ["/opengraph-image.svg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

const themeScript = `
(function() {
  try {
    var key = 'vitalsense-theme';
    var theme = localStorage.getItem(key);
    if (!theme) {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  } catch (error) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-3 focus:text-background"
        >
          Skip to content
        </a>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
