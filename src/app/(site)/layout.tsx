import "@/styles/globals.css";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CTAWhatsAppBar from "@/components/site/CTAWhatsAppBar";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: `CMAS Dalış Eğitimi | ${siteConfig.city} | ${siteConfig.name}`,
  description: "Bir, İki, Üç Yıldız ve Donanımlı Dalış eğitimleri. Güvenli, küçük gruplar; WhatsApp'tan hemen bilgi alın.",
  metadataBase: new URL("https://vatoz-dalis-merkezi.vercel.app"),
  keywords: ["dalış eğitimi", "CMAS", "bir yıldız dalıcı", "donanımlı dalış", "İstanbul dalış", "scuba diving"],
  authors: [{ name: "Vatoz Dalış Merkezi" }],
  creator: "Vatoz Dalış Merkezi",
  openGraph: {
    title: `CMAS Dalış Eğitimi | ${siteConfig.city} | ${siteConfig.name}`,
    description: "Bir, İki, Üç Yıldız ve Donanımlı Dalış eğitimleri. Güvenli, küçük gruplar.",
    url: "https://vatoz-dalis-merkezi.vercel.app",
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `CMAS Dalış Eğitimi | ${siteConfig.name}`,
    description: "Bir, İki, Üç Yıldız ve Donanımlı Dalış eğitimleri.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-[60vh] pb-16 md:pb-0 pt-16">{children}</main>
          <Footer />
          <CTAWhatsAppBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
