import localFont from "next/font/local";
import "./globals.css";
import "@/public/fonts/Circularstd/stylesheet.css";
import "@/public/fonts/Helvatica/stylesheet.css";
import "@/public/fonts/Neuemontreal/stylesheet.css";
import "@/public/fonts/Gilroy/stylesheet.css";

import { Suspense } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/toaster";
import Lenisprovider from "@/components/lenisprovider";

export const metadata = {
  title: "Vitasenseai",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={` antialiased`}>
        <Lenisprovider>
          <Suspense fallback={<div></div>}>
            <Navbar />
            {children}
            <Footer />
            <Toaster />
          </Suspense>
        </Lenisprovider>
      </body>
    </html>
  );
}
