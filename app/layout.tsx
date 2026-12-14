import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const description =
  "Software and ML engineer finishing a CS degree at Stony Brook University. On-device computer vision, LLM apps, ML in the browser and embedded sensing.";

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
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
