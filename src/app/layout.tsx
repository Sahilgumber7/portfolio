// app/layout.tsx
import type { Metadata } from "next";
import { Poppins, Rubik } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { portfolioConfig } from "@/config/portfolio.config";
import { ThemeProvider } from "@/components/ThemeProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poppins",
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.seo.url),
  title: {
    default: `${portfolioConfig.name} | AI & Full-Stack Engineer`,
    template: `%s | ${portfolioConfig.name}`,
  },
  description: portfolioConfig.description,
  keywords: portfolioConfig.seo.keywords,
  authors: portfolioConfig.seo.authors,
  creator: portfolioConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioConfig.seo.url,
    title: portfolioConfig.name,
    description: portfolioConfig.description,
    images: [portfolioConfig.seo.ogImage],
    siteName: portfolioConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.name,
    description: portfolioConfig.description,
    images: [portfolioConfig.seo.ogImage],
    creator: portfolioConfig.seo.twitterHandle,
  },

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(`${poppins.variable} ${rubik.variable}`)}>
        <ThemeProvider attribute="class" defaultTheme="dark" storageKey="sahil-portfolio-theme-v2" enableSystem>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-background focus:p-4">Skip to content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1}
            className="site-main"
          >
            <div className="relative z-10 w-full">
              {children}
              <footer className="site-footer">
                <p>{portfolioConfig.name} / {portfolioConfig.location}</p>
                <div className="flex flex-wrap gap-5">
                  <a href={`mailto:${portfolioConfig.email}`}>Email</a>
                  <a href={portfolioConfig.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="/designs">UI portfolio</a>
                  <a href="/more">Community</a>
                  <a href="/sahilresume.pdf" download="Sahil-Gumber-Resume.pdf">Download resume</a>
                </div>
                <p className="template-credit">Built with components adapted from <a href="https://github.com/magicuidesign/portfolio" target="_blank" rel="noopener noreferrer">Magic UI Portfolio</a> by Dillion Verma.</p>
              </footer>
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
