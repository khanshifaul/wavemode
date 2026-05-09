import type { Metadata } from "next";
import { Outfit, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { PlayerProvider } from "@/components/providers/player-provider";
import AudioPlayer from "@/components/player/audio-player";
import GrainOverlay from "@/components/ui/grain-overlay";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WAVEMODE | Future Audio Experience",
  description: "Immersive audio-reactive music experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-background text-foreground overflow-x-hidden`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PlayerProvider>
            <div className="flex flex-col min-h-dvh relative">
              <GrainOverlay />
              <Header />
              <div className="flex-1 relative z-10">
                {children}
              </div>
              <Footer />
              <AudioPlayer />
            </div>
          </PlayerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
