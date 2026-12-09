"use client";

import { Button } from "@/components/ui/button";
import { 
  Play, Users, Trophy, Star, Sparkles, Award, VideoIcon, BellIcon, 
  ChevronRight, Crown 
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "/hero-1.jpg",
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
    "/hero.jpeg",
  ];

  const meetingLinks = [
    {
      href: "https://meet.google.com/isn-hyzm-bdk",
      icon: VideoIcon,
      label: "TCA MEETING",
      bg: "from-blue-500 to-indigo-600",
    },
    {
      href: "https://meet.jit.si/TelanganaChessAcademy",
      icon: Play,
      label: "START CALL",
      bg: "from-cyan-500 to-sky-600",
    },
    {
      href: "https://meet.google.com/nhx-mfzc-fsi",
      icon: Play,
      label: "G-MEET",
      bg: "from-purple-500 to-fuchsia-600",
    },
    {
      href: "https://meet.google.com/mwk-zhcq-fts",
      icon: Sparkles,
      label: "BCA MEETING",
      bg: "from-emerald-500 to-teal-600",
    },
    {
      href: " https://meet.google.com/azx-brjh-ccv",
      icon: BellIcon,
      label: "HCI MEETING",
      bg: "from-green-500 to-lime-600",
    },
    {
      href: "https://meet.google.com/aoq-xcnz-mwx",
      icon: BellIcon,
      label: "COACH NARESH",
      bg: "from-orange-500 to-red-600",
    },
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
      className="relative min-h-screen pt-26 md:pt-32 pb-16 flex items-center overflow-hidden bg-white"
    >
      {/* Background and Blobs */}
      <div className="absolute inset-0 z-0 opacity-80" style={{ background: "linear-gradient(135deg, #FFF3E0 0%, #E8F5E9 35%, #E1F5FE 70%, #F3E5F5 100%)" }} />
      
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0 overflow-hidden">
        {chessPieces.map((piece, i) => (
          <div key={i} className="absolute text-7xl md:text-9xl select-none font-serif" style={{ left: `${5 + i * 15}%`, top: `${10 + (i % 3) * 25}%`, animation: `float ${10 + i * 2}s ease-in-out infinite`, color: i % 2 === 0 ? "#2E7D32" : "#1976D2" }}>{piece}</div>
        ))}
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Side Content */}
          <div className="text-center lg:text-left space-y-10">
            
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-emerald-200 text-emerald-800 px-4 py-2 rounded-full text-sm font-bold shadow-md animate-bounce-slow">
              <Crown className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp +91 98 64 64 64 81</span>
              <Sparkles className="w-4 h-4 text-orange-500" />
            </div>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-3xl font-black tracking-tighter text-slate-900 leading-none">
              BHARAT CHESS {" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-500 to-blue-600 animate-gradient">SCHOOL</span>
            </h1>

            {/* Main CTA Buttons - Glowing Style */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold h-16 px-8 rounded-2xl shadow-xl transition-all duration-300 text-lg group bg-white/80"
              >
                <a href="https://www.telanganachessacademy.com/events" target="_blank">
                  <Trophy className="w-6 h-6 mr-2" />
                  Events & Tournaments
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold h-16 px-8 rounded-2xl shadow-2xl transition-all duration-300 text-lg group animate-pulse-glow"
              >
                <a href="https://tcsonline.telanganachessschool.com" target="_blank">
                  <Users className="w-6 h-6 mr-2" />
                  ONLINE COACHING
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            {/* Meeting Links Grid - Gradient Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {meetingLinks.map((link, idx) => (
                <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="block group">
                  <div className={`relative overflow-hidden bg-gradient-to-br ${link.bg} p-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 active:scale-95 flex items-center gap-2 text-white`}>
                    <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors" />
                    <link.icon className="w-4 h-4 relative z-10" />
                    <span className="font-bold text-[10px] sm:text-xs uppercase tracking-widest relative z-10">
                      {link.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: "Events", value: "120+", icon: Trophy, color: "text-orange-500" },
                { label: "Students", value: "600+", icon: Users, color: "text-blue-600" },
                { label: "Champions", value: "60+", icon: Award, color: "text-green-600" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/60 backdrop-blur-md rounded-2xl p-4 text-center border border-white shadow-sm hover:shadow-md transition-all">
                  <div className={`text-2xl font-black text-slate-900`}>{stat.value}</div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Carousel */}
          <div className="flex justify-center lg:justify-end relative group">
            <div className="relative w-full max-w-md lg:max-w-xl aspect-square">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-green-200 to-blue-200 rounded-full blur-3xl opacity-60 -z-10 group-hover:opacity-80 transition-opacity"></div>
              
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[10px] border-white">
                {heroImages.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt="Academy Highlight"
                    fill
                    className={`object-cover transition-opacity duration-1000 ${index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
                    priority={index === 0}
                  />
                ))}
              </div>
              
              <div className="absolute -bottom-6 -left-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white flex items-center gap-4 animate-bounce-slow z-20">
                <div className="bg-green-100 p-3 rounded-full"><Award className="w-8 h-8 text-green-600" /></div>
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
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 4s ease infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 30px -5px rgba(139, 92, 246, 0.4); }
          50% { box-shadow: 0 15px 45px -5px rgba(139, 92, 246, 0.6); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
      `}</style>
    </section>
  );
}
