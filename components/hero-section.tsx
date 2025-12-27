"use client";

import { Button } from "@/components/ui/button";
import { 
  Play, Users, Trophy, Star, Sparkles, 
  Award, VideoIcon, BellIcon, ChevronRight 
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
    "/hero-6.jpg",
  ];

  const meetingLinks = [
    { label: "G-Meet", icon: VideoIcon, bg: "bg-amber-500", href: "https://meet.google.com/vjj-cfpx-dav?pli=1" },
    { label: "START CALL", icon: Play, bg: "bg-[#1a5f5f]", href: "https://meet.jit.si/TelanganaChessAcademy" },
    { label: "Call Naresh", icon: Play, bg: "bg-indigo-600", href: "https://meet.google.com/wuk-nfie-mgx" },
    { label: "TCS Meeting", icon: Sparkles, bg: "bg-emerald-600", href: "https://meet.google.com/atu-ziid-ojg" },
    { label: "BCA Meeting", icon: BellIcon, bg: "bg-violet-600", href: "https://meet.google.com/uux-vyxa-pgq" },
    { label: "Call Rohith", icon: BellIcon, bg: "bg-rose-500", href: "https://meet.google.com/mxj-uwyj-vzp" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const chessPieces = ["♔", "♕", "♖", "♗", "♘", "♙"];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 md:pt-32 pb-16 flex items-center overflow-hidden bg-white"
    >
      {/* Background Gradients */}
      <div 
        className="absolute inset-0 z-0 opacity-80"
        style={{
          background: "linear-gradient(135deg, #FFF3E0 0%, #E8F5E9 35%, #E1F5FE 70%, #F3E5F5 100%)",
        }}
      />
      
      {/* Floating Chess Pieces Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0 overflow-hidden">
        {chessPieces.map((piece, i) => (
          <div
            key={i}
            className="absolute text-7xl md:text-9xl lg:text-[10rem] select-none font-serif"
            style={{
              left: `${5 + i * 15}%`,
              top: `${10 + (i % 3) * 25}%`,
              animation: `float ${10 + i * 2}s ease-in-out infinite`,
              color: i % 2 === 0 ? "#2E7D32" : "#1976D2",
              textShadow: "0 4px 12px rgba(0,0,0,0.1)"
            }}
          >
            {piece}
          </div>
        ))}
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Side - Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-green-200 text-green-800 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>Certified FIDE Coaches</span>
              <Sparkles className="w-4 h-4 text-blue-500" />
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a5f5f] via-[#2E7D32] to-[#1976D2]">
                Bharat Chess School
              </span>
            </h1>

            {/* SIMPLE PRIMARY BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-[#1a5f5f] hover:bg-[#134646] text-white font-bold px-8 h-14 rounded-xl text-lg shadow-sm transition-all">
                <Link href="https://coaching.telanganachessacademy.com/login" target="_blank">
                  <Users className="w-5 h-5 mr-2" /> Online Coaching
                </Link>
              </Button>

              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 h-14 rounded-xl text-lg shadow-sm transition-all">
                <Link href="https://telanganachessacademy.com/tournaments" target="_blank">
                  <Trophy className="w-5 h-5 mr-2" /> Events & Tournaments
                </Link>
              </Button>
            </div>

            {/* SIMPLE GRID MEETING BUTTONS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {meetingLinks.map((link, idx) => (
                <Link key={idx} href={link.href} target="_blank" className={`flex items-center gap-2 p-4 ${link.bg} text-white rounded-xl hover:opacity-90 transition-all shadow-sm active:scale-95`}>
                  <link.icon className="w-4 h-4" />
                  <span className="font-bold text-xs uppercase tracking-wider">{link.label}</span>
                </Link>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4">
              {[
                { label: "Tournaments", value: "120+", icon: Trophy, color: "text-orange-500", border: "border-orange-100" },
                { label: "Students", value: "600+", icon: Users, color: "text-blue-600", border: "border-blue-100" },
                { label: "Champions", value: "60+", icon: Award, color: "text-green-600", border: "border-green-100" },
              ].map((stat, idx) => (
                <div key={idx} className={`bg-white rounded-xl p-4 text-center shadow-sm border ${stat.border}`}>
                  <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                  <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
                  <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image Slideshow */}
          <div className="flex justify-center lg:justify-end relative group">
            <div className="relative w-full max-w-md lg:max-w-xl aspect-[6/5]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-green-200 to-blue-200 rounded-full blur-3xl opacity-60 -z-10"></div>
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                {heroImages.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt={`Highlight ${index + 1}`}
                    fill
                    className={`object-cover transition-opacity duration-1000 ${
                      index === currentImageIndex ? "opacity-100" : "opacity-0"
                    }`}
                    priority={index === 0}
                  />
                ))}
              </div>
              
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white px-6 py-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-4 animate-bounce-slow z-20">
                <div className="bg-green-100 p-2 rounded-full">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Join The</p>
                  <p className="text-lg font-black text-slate-800">Champions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
      `}</style>
    </section>
  );
}
