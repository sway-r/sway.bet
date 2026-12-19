import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE_URL, DESCRIPTION, personJsonLd, jsonLdScript } from "@/lib/person";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Swayam Rathod",
  description: DESCRIPTION,
  authors: [{ name: "Swayam Rathod", url: SITE_URL }],
  openGraph: {
    type: "profile",
    siteName: "Swayam Rathod",
    title: "Swayam Rathod",
    description: DESCRIPTION,
    firstName: "Swayam",
    lastName: "Rathod",
    images: [{ url: "/swayam-rathod.jpg", width: 800, height: 800, alt: "Swayam Rathod" }],
  },
  twitter: {
    card: "summary",
    title: "Swayam Rathod",
    description: DESCRIPTION,
    images: ["/swayam-rathod.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(personJsonLd)}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
