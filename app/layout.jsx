import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SessionWrapper from "./components/SessionWrapper";
import SmoothScroll from "./components/SmoothScroll";

//https://bg.ibelick.com/

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: '%s | FundCrew',
    default: 'FundCrew - Fund Your Creative Vision',
  },
  description: "The #1 crowdfunding platform for creators. Get funded by your fans directly.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>☕</text></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionWrapper>
          <SmoothScroll />
          <Navbar></Navbar>
          <div className="min-h-screen pt-24 pb-10 px-6 max-w-7xl mx-auto">
            {children}
          </div>
          <Footer></Footer>
        </SessionWrapper>
      </body>
    </html>
  );
}
