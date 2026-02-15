import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PromoBar from "@/components/layout/PromoBar";
import AnimatedLayout from "@/components/layout/AnimatedBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Drushti | Custom Business Cards & More",
  description: "Create custom visiting cards, t-shirts, mugs, and more with our premium printing services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* <PromoBar /> */}
        {/* <AnimatedLayout> */}
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        {/* </AnimatedLayout> */}
      </body>
    </html>
  );
}
