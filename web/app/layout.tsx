import type { Metadata } from "next";
import { Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300", "400"],
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Steward",
  description: "A daily, institutional read on what your hotel is worth.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Nav />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10">{children}</main>
        <footer className="border-t border-rule px-6 py-6 text-xs text-muted">
          <div className="mx-auto max-w-6xl">
            Synthetic data for demonstration. Steward reports only; it moves no money and takes no action.
          </div>
        </footer>
      </body>
    </html>
  );
}
