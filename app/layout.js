import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Next.js Full Auth",
  description: "Login/signup with NextAuth + MongoDB",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main style={{ maxWidth: 900, margin: "2rem auto", padding: "0 1rem" }}>
          {children}
        </main>
      </body>
    </html>
  );
}


