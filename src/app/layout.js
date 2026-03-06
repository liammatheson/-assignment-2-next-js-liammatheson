import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ensureSchema } from "@/lib/init";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

ensureSchema().catch(console.error);

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
    title: "Job Application Tracker",
    description: "Track your job applications",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-cover bg-fixed bg-center`}
                style={{ backgroundImage: `url('https://wallpapercave.com/wp/RPCTTHZ.jpg')` }}>
                <Navbar />
                <main className="flex-1 p-6">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}