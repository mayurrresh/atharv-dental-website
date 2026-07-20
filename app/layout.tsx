import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atharv Dentofacial Aesthetic Laser Clinic",
    template: "%s | Atharv Dentofacial Aesthetic Laser Clinic",
  },
  description:
    "Atharv Dentofacial Aesthetic Laser Clinic & Implant Centre offers advanced dental, cosmetic, laser, and skin treatments in Chhatrapati Sambhajinagar. Trusted care since 2013.",
  keywords: [
    "Dentist",
    "Dental Clinic",
    "Dental Implants",
    "Root Canal",
    "Smile Designing",
    "Laser Treatment",
    "Skin Clinic",
    "Hydrafacial",
    "Cosmetic Dentist",
    "Chhatrapati Sambhajinagar",
    "Aurangabad",
  ],
  authors: [
    {
      name: "Atharv Dentofacial Aesthetic Laser Clinic",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}