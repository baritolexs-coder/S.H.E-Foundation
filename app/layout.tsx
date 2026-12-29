import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/fraunces/900-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { SITE } from "@/lib/site";

export const revalidate = 60;

const description = "An independent women and girls development organisation. Education, care, safety, economic power and leadership. Local impact, global reach.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "S.H.E Empowered — Support · Heal · Empower", template: "%s — S.H.E Empowered" },
  description,
  openGraph: { siteName: SITE.name, type: "website", images: ["/logo/share.jpg"], description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header /><main id="main">{children}</main><Footer /><Motion />
      </body>
    </html>
  );
}
