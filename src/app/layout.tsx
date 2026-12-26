import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Idaaray-e-Aasra | ادارۂ آسرا",
  description:
    "Useful things, thoughtfully passed on. A dignified bridge from generous homes to families and communities who need support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${nastaliq.variable}`}>
      <body className="bg-[#FBF9F4] text-[#1D3B2A] font-sans antialiased selection:bg-[#23533A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
