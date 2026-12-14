import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const description =
  "Software engineer building on-device computer vision, LLM apps, ML in the browser and embedded sensing. CS at Stony Brook University. Open to software and ML engineering roles.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-eight-coral-60.vercel.app"),
  title: "Alan John | Software & ML Engineer",
  description,
  openGraph: {
    title: "Alan John | Software & ML Engineer",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan John | Software & ML Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.setAttribute("data-theme","light");}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
