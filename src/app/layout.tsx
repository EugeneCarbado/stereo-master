import type { Metadata, Viewport } from "next";
import { Nunito, Yellowtail } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const yellowtail = Yellowtail({
  variable: "--font-yellowtail",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: { default: "Stereo Master", template: "%s | Stereo Master" },
  description: "Stereo Master, DJ. Disco, Italo & beyond, all night.",
};

export const viewport: Viewport = { themeColor: "#131212" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${yellowtail.variable}`}>
      <body>
        <div className="page">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
