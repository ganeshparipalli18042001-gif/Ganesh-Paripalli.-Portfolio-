import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ganesh Paripalli | Software Engineer",
  description: "Java Full Stack Developer building resilient backend systems, distributed applications and AI-powered engineering tools.",
  metadataBase: new URL("https://ganeshparipalli18042001-gif.github.io"),
  openGraph: { title: "Ganesh Paripalli | Software Engineer", description: "Backend engineering, distributed systems and AI agents.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
