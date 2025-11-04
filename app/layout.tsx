import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: "Sahukar Group - All Problem, One Solution",
  description: "From home to business, we solve everything under one trusted name. Based in Indore, Madhya Pradesh.",
  keywords: "Sahukar Group, Krishna Sahukar, Indore Business, Business Solutions, Corporate Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-poppins antialiased`}>
        {children}
      </body>
    </html>
  );
}
