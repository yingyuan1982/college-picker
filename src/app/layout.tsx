import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { SelectionProvider } from "@/hooks/useCollegeSelection";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "College Picker — Find Your Perfect College",
  description:
    "Compare colleges side-by-side to find the best fit for you. Search by location, cost, acceptance rate, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${nunito.variable}`}>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <SelectionProvider>
          <Header />
          <main className="flex-1">{children}</main>
        </SelectionProvider>
      </body>
    </html>
  );
}
