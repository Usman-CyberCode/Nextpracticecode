import type { Metadata } from "next";
import "./globals.css";

import Footer from "./components/Footer";
export const metadata: Metadata = {
  title: "MY Next App",
  description: "This is my First Nwxt.js Project",
};

export default function RootLayout({ children ,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body>
        {children}</body>
        <Footer/>
    </html>
  );
}
