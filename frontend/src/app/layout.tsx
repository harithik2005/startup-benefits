import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../components/layout/Navbar";

export const metadata: Metadata = {
  title: "Startup Benefits",
  description: "Exclusive SaaS deals for startups",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        <div className="pt-20">{children}</div>
      </body>
    </html>
  );
}
