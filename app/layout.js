import { Space_Grotesk, Manrope, Inter_Tight } from "next/font/google";
import "./globals.css";
import "react-circular-progressbar/dist/styles.css";
import QueryProvider from "@/query/QueryProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kareer Sync",
  description: "The only tracker you need to land your dream job",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${interTight.variable} h-full antialiased`}
      data-theme="dark"
    >
      <body className="min-h-full flex flex-col font-inter-tight bg-dark-300">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
