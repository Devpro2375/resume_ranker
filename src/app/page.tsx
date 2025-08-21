// app/page.js
"use client";

import Head from "next/head";
import { Inter, Playfair_Display } from "next/font/google";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Zap,
  ShieldCheck,
  Code2,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
});

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div
      className={`${inter.variable} ${playfair.variable} min-h-screen bg-[#0B0F19] text-[#E5E7EB] font-sans`}
    >
      <Head>
        <title>Smart Resume Ranker</title>
        <meta
          name="description"
          content="AI-powered, transparent resume ranking for fair and efficient candidate screening."
        />
      </Head>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B0F19]/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#F5B301]">
            Smart Resume Ranker
          </h1>
          <div className="hidden md:flex space-x-6">
            <a href="#features" className="hover:text-[#F5B301] transition">
              Features
            </a>
            <a href="#how" className="hover:text-[#F5B301] transition">
              How It Works
            </a>
            <a href="#tech" className="hover:text-[#F5B301] transition">
              Technology
            </a>
          </div>
          <Button className="hidden md:inline-flex bg-[#F5B301] text-[#0B0F19] font-semibold rounded-full hover:bg-[#d49a00]">
            Get Free Demo
          </Button>
          <button
            className="md:hidden text-[#E5E7EB] hover:text-[#F5B301]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-[#0B0F19] border-t border-gray-800 px-4 py-4 flex flex-col space-y-4">
            <a
              href="#features"
              className="hover:text-[#F5B301] transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#how"
              className="hover:text-[#F5B301] transition"
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#tech"
              className="hover:text-[#F5B301] transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Technology
            </a>
            <Button className="bg-[#F5B301] text-[#0B0F19] font-semibold rounded-full hover:bg-[#d49a00]">
              Get Free Demo
            </Button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="relative h-screen flex items-center justify-center px-4 sm:px-6 text-center bg-gradient-to-b from-[#0B0F19] via-[#111827] to-black">
        <div className="relative z-10 max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 text-[#F5B301] leading-tight">
            Fair, Transparent & AI-Powered Hiring
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed">
            Revolutionize recruitment with AI that explains every decision. No
            bias, no black boxes—just efficient, trustworthy candidate ranking.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-[#F5B301] hover:bg-[#d49a00] text-[#0B0F19] font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full">
              Start Ranking Resumes
            </Button>
            <Button
              variant="outline"
              className="rounded-full border border-gray-500 text-black hover:text-white hover:bg-gray-800 py-3 px-6 sm:py-4 sm:px-8"
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </header>

      {/* Features */}
      <section
        id="features"
        className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#111827] border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-[#F5B301]">
            Why Choose Smart Resume Ranker?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
            {[
              {
                icon: <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-[#F5B301]" />,
                title: "Fair & Transparent",
                desc: "Explainable AI shows why each candidate ranks—build trust in every decision.",
              },
              {
                icon: <Zap className="w-10 h-10 sm:w-12 sm:h-12 text-[#F5B301]" />,
                title: "Lightning Fast",
                desc: "Screen hundreds of resumes in seconds while ensuring quality matches.",
              },
              {
                icon: <Users className="w-10 h-10 sm:w-12 sm:h-12 text-[#F5B301]" />,
                title: "Human-Centric",
                desc: "No bias. Just insights that help recruiters focus on people, not paperwork.",
              },
            ].map((f, i) => (
              <Card
                key={i}
                className="bg-[#0B0F19] border border-gray-700 shadow-lg rounded-2xl hover:scale-105 transition"
              >
                <CardContent className="flex flex-col items-center text-center p-6 sm:p-8">
                  {f.icon}
                  <h3 className="text-xl sm:text-2xl font-bold mt-4 mb-2 text-[#F5B301]">
                    {f.title}
                  </h3>
                  <p className="text-gray-300">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how"
        className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#0B0F19] border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 text-[#F5B301]">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              {
                step: "Upload & Classify",
                desc: "Add your job description & resumes. Our AI instantly categorizes them.",
              },
              {
                step: "Rank & Score",
                desc: "TF-IDF + Cosine Similarity ensure precise matching with transparent scores.",
              },
              {
                step: "Explain & Decide",
                desc: "See keyword matches and insights for data-driven, bias-free hiring.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 bg-[#111827] border border-gray-700 rounded-xl shadow-lg"
              >
                <CheckCircle2 className="w-12 h-12 sm:w-14 sm:h-14 text-[#F5B301] mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-[#F5B301] mb-2">
                  {s.step}
                </h3>
                <p className="text-gray-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech */}
      <section
        id="tech"
        className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#111827] border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-[#F5B301]">
            Powered by Modern Tech
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5B301] mb-4">
                Backend
              </h3>
              <ul className="space-y-3 text-gray-300 text-base sm:text-lg">
                <li>⚡ Python (ML & NLP)</li>
                <li>⚡ Flask APIs</li>
                <li>⚡ Scikit-learn models</li>
                <li>⚡ NLTK text processing</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5B301] mb-4">
                Frontend
              </h3>
              <ul className="space-y-3 text-gray-300 text-base sm:text-lg">
                <li>✨ Next.js performance</li>
                <li>✨ ShadCN UI library</li>
                <li>✨ Tailwind CSS styling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 text-center bg-[#0B0F19] border-t border-gray-800">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#F5B301]">
          Ready to Transform Hiring?
        </h2>
        <p className="text-lg sm:text-xl mb-8 text-gray-300">
          Join 100+ recruiters already hiring smarter. Get your free demo now.
        </p>
        <Button className="bg-[#F5B301] hover:bg-[#d49a00] text-[#0B0F19] font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full">
          Get Free Demo
        </Button>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 text-center bg-black border-t border-gray-800">
        <p className="text-gray-400 text-sm sm:text-base">
          &copy; 2025 Smart Resume Ranker · Empowering Fair Hiring Worldwide
        </p>
      </footer>
    </div>
  );
}
