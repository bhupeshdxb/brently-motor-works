import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brently Motor Works | Discover Driving Pleasure",
  description: "Premium automotive care for all car brands. Professional servicing, diagnostics and repairs in Anand, Gujarat.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
