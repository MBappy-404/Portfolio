import type { Metadata } from "next";
import { Geist, Geist_Mono, Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ProvidersWrapper from "@/providers/ProvidersWrapper";
import { ThemeProvider } from "next-themes";
// import CustomCursor from "@/components/custom-cursor";
import ParticleBackground from "@/components/particle-background";
import MusicPlayerButton from "@/components/MusicPlayerButton";
import PreloaderManager from "@/components/Preloader/PreloaderManager";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-orbitron",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Bappy",
  description:
    "Discover a wide selection of movies at CineVerse. Browse through new releases, popular films, and find your next favorite movie with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${orbitron.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="portfolio_theme"
        >
          {/* <CustomCursor /> */}

          <div>
            <ProvidersWrapper>
              <PreloaderManager>
                <ParticleBackground />
                {children}
              </PreloaderManager>
            </ProvidersWrapper>
            {/* <MusicPlayerButton /> */}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
