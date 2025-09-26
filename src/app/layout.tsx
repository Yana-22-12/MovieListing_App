import "./globals.css";
import Navbar from "./Components/navbar/page";

export const metadata = {
  title: "MLink - Movie Listing App",
  description: "A simple movie listing application built with Next.js",
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-950 text-white">
        <Navbar />

        <main className="flex-grow">

          {children}
        </main>
      </body>
    </html>
  );
}
