import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Piyush Maheshwari | Java & Full-Stack Developer Portfolio",
  description: "Explore the professional portfolio of Piyush Maheshwari, a Java Developer and Full-Stack Engineer specializing in backend development, web automation, and scalable database systems.",
  keywords: "Piyush Maheshwari, Java Developer, Full-Stack Engineer, Backend Developer, Next.js Portfolio, React, Node.js, Express, MongoDB, Data Analyst, Flask, Python Automation, SIH Hackathon",
  authors: [{ name: "Piyush Maheshwari" }],
  creator: "Piyush Maheshwari",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/yadavharsh555/MY-Portfolio",
    title: "Piyush Maheshwari | Java & Full-Stack Developer",
    description: "Creative java and Full-Stack Developer specializing in robust backends, data visualization, and modern web applications.",
    siteName: "Piyush Maheshwari Portfolio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body
        className={`${plusJakarta.variable} ${geistMono.variable} antialiased bg-dark-bg text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
