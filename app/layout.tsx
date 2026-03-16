import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { ComplianceSplash } from "@/components/ComplianceSplash";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-headings",
  weight: ["700", "900"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Secret Angle | Hyperlocal Food Rescue",
  description: "Redistributing surplus food from kitchens to slums.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body 
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
        suppressHydrationWarning
      >
        <ComplianceSplash />
        {children}
      </body>
    </html>
  );
}
