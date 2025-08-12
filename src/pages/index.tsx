import { AppBar } from "@/Components/AppBar";
import { Sidebar } from "@/Components/Sidebar";
import { VideoGrid } from "@/Components/VideoGrid";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div>
      <AppBar />
      <div className="flex gap-2 mt-20 relative">
      <Sidebar />
      <VideoGrid />
      </div>
    </div>
  );
}
