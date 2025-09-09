"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [depth, setDepth] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7; // Slower, more ambient feel
    }

    // Scroll-based depth tracking
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrollY(scrollPosition);
      
      // Calculate depth based on scroll (max 45m at 100vh scroll)
      const maxScroll = window.innerHeight;
      const calculatedDepth = Math.min(Math.round((scrollPosition / maxScroll) * 45), 45);
      setDepth(calculatedDepth);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setIsAudioPlaying(true);
        }).catch(() => {
          // Audio play failed (autoplay policy)
          console.log('Audio autoplay was prevented');
        });
      }
    }
  };

  return (
    <section className="relative overflow-hidden h-screen flex items-center -mt-16">
      {/* Vibrant Underwater Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-900 z-0"></div>
      
      {/* Dynamic Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/30 via-blue-500/20 to-purple-600/40 z-1"></div>
      
      {/* Animated Gradient Waves */}
      <div className="absolute inset-0 z-2">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-400/15 to-transparent animate-pulse animation-delay-300"></div>
      </div>
      
      {/* Sparkling Bubbles */}
      <div className="absolute inset-0 z-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float-up-${i % 3 + 1}`}
            style={{
              left: `${5 + (i * 4.5) % 90}%`,
              width: `${6 + (i % 5) * 3}px`,
              height: `${6 + (i % 5) * 3}px`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${6 + (i % 4) * 2}s`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(156,255,255,0.4) 50%, transparent 100%)'
                : i % 3 === 1
                ? 'radial-gradient(circle, rgba(0,255,255,0.6) 0%, rgba(255,255,255,0.3) 50%, transparent 100%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(0,200,255,0.5) 50%, transparent 100%)',
              boxShadow: '0 0 15px rgba(255,255,255,0.3)'
            }}
          />
        ))}
      </div>
      
      {/* Enhanced Caustic Light Patterns */}
      <div className="absolute inset-0 z-15">
        <div className="absolute inset-0 bg-[url('/caustic-overlay.svg')] opacity-60 animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-200/10 to-transparent animate-wave"></div>
      </div>
      
      {/* Light Rays */}
      <div className="absolute inset-0 z-16">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-b from-white/20 via-cyan-300/10 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
              top: '-10%',
              width: '2px',
              height: '120%',
              transform: `rotate(${-15 + i * 5}deg)`,
              animation: `lightRay ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.7}s`
            }}
          />
        ))}
      </div>
      
      {/* Swimming Fish Silhouettes */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-1/4 left-0 w-16 h-8 opacity-30 animate-swim-right">
          <svg viewBox="0 0 64 32" className="w-full h-full fill-current text-white/40">
            <path d="M2 16c8-4 16-4 24 0s16 4 24 0c4-2 8-2 12 0l-4 2c-8 2-16 2-24-2s-16-2-24 2z"/>
            <circle cx="50" cy="16" r="3"/>
          </svg>
        </div>
        <div className="absolute top-1/2 right-0 w-20 h-10 opacity-25 animate-swim-left">
          <svg viewBox="0 0 80 40" className="w-full h-full fill-current text-white/30">
            <path d="M2 20c10-5 20-5 30 0s20 5 30 0c5-2.5 10-2.5 15 0l-5 2.5c-10 2.5-20 2.5-30-2.5s-20-2.5-30 2.5z"/>
            <circle cx="60" cy="20" r="4"/>
          </svg>
        </div>
      </div>
      
      {/* Fixed Depth Indicator - Always Visible */}
      <div className="fixed top-4 right-4 md:top-8 md:right-8 z-50">
        <div className="bg-black/60 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/30 shadow-2xl">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${depth > 0 ? 'bg-yellow-400' : 'bg-green-400'}`}></div>
            <div className="text-white/90 text-xs font-mono font-bold hidden md:block">DIVE COMPUTER</div>
            <div className="text-white/90 text-xs font-mono font-bold md:hidden">DERINLIK</div>
          </div>
          <div className="text-white text-xl md:text-2xl font-bold font-mono">
            <span className={`${
              depth === 0 ? "text-white" :
              depth <= 10 ? "text-green-300" :
              depth <= 20 ? "text-yellow-300" :
              depth <= 30 ? "text-orange-300" :
              "text-red-300"
            } transition-colors duration-300`}>{depth}</span>
            <span className="text-sm ml-1 text-white/80">M</span>
          </div>
          <div className="w-16 md:w-20 h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                depth <= 10 ? "bg-gradient-to-r from-green-400 to-green-500" :
                depth <= 20 ? "bg-gradient-to-r from-green-400 via-yellow-400 to-yellow-500" :
                depth <= 30 ? "bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500" :
                "bg-gradient-to-r from-orange-400 via-red-400 to-red-500"
              }`}
              style={{ width: `${Math.min((depth / 45) * 100, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-white/70 mt-1 font-mono">
            <span>0</span>
            <span>45M</span>
          </div>
          {depth > 30 && (
            <div className="text-xs text-red-300 font-mono mt-1 text-center animate-pulse hidden md:block">
              DERİN DALIŞTA DİKKAT!
            </div>
          )}
          {depth > 30 && (
            <div className="text-xs text-red-300 font-mono mt-1 text-center animate-pulse md:hidden">
              DİKKAT!
            </div>
          )}
        </div>
      </div>
      
      {/* Fixed Audio Controls - Desktop Only */}
      <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col gap-3 hidden md:flex">
        {/* Ocean Sounds Toggle */}
        <div className="bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/30 shadow-2xl">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleAudio}
            className="text-white/90 hover:text-white p-1 h-auto"
          >
            {isAudioPlaying ? (
              <Volume2 className="h-4 w-4 text-cyan-300" />
            ) : (
              <VolumeX className="h-4 w-4 text-gray-400" />
            )}
            <span className="ml-2 text-xs font-mono font-bold">
              {isAudioPlaying ? "SES AÇIK" : "DENIZ SESİ"}
            </span>
          </Button>
        </div>
        
        {/* Dive Status */}
        <div className="bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/30 shadow-2xl">
          <div className="flex items-center gap-2 text-white/90 text-xs">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="font-mono font-bold">DIVE MODE</span>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => setIsAudioPlaying(true)}
        onPause={() => setIsAudioPlaying(false)}
      >
        <source src="/ocean-ambient.mp3" type="audio/mpeg" />
        {/* Fallback - Silent audio for browsers that don't support the format */}
      </audio>
      
      {/* Coral Reef Silhouettes at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-25">
        <svg viewBox="0 0 1920 128" className="w-full h-full opacity-20 fill-current text-brand-primary-300">
          <path d="M0,128 L0,100 C100,80 200,60 300,70 C400,80 500,90 600,85 C700,80 800,75 900,80 C1000,85 1100,90 1200,85 C1300,80 1400,75 1500,80 C1600,85 1700,90 1800,85 C1850,82.5 1885,81.25 1920,80 L1920,128 Z"/>
          <circle cx="150" cy="95" r="8"/>
          <circle cx="300" cy="88" r="6"/>
          <circle cx="450" cy="92" r="10"/>
          <circle cx="600" cy="87" r="7"/>
          <circle cx="750" cy="90" r="9"/>
          <circle cx="900" cy="85" r="8"/>
          <circle cx="1050" cy="89" r="6"/>
          <circle cx="1200" cy="86" r="11"/>
          <circle cx="1350" cy="91" r="7"/>
          <circle cx="1500" cy="88" r="9"/>
          <circle cx="1650" cy="90" r="8"/>
          <circle cx="1800" cy="87" r="6"/>
        </svg>
      </div>
      
      {/* Content */}
      <div className="container relative z-30 py-20 lg:py-32 text-white">
        <div className="max-w-4xl">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight drop-shadow-2xl">
              <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
                Vatoz'la maviye ilk{" "}
              </span>
              <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-lg">
                adımını
              </span>
              <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent"> at</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/95 max-w-2xl leading-relaxed backdrop-blur-md bg-gradient-to-r from-black/30 via-blue-900/40 to-black/30 p-6 rounded-2xl border border-white/20 shadow-2xl">
              <span className="bg-gradient-to-r from-cyan-100 to-white bg-clip-text text-transparent font-medium">
                PADI & CMAS sertifikalı eğitmenlerle güvenle dal. Küçük gruplar, kişiselleştirilmiş eğitim, tam destek.
              </span>
            </p>
          </div>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-300">
            <Button asChild size="lg" variant="accent" className="group btn-enhanced shadow-2xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 border-2 border-white/30 text-white font-bold">
              <Link href="/egitimler">
                <span className="bg-gradient-to-r from-white to-yellow-100 bg-clip-text text-transparent">
                  Eğitimleri Keşfet
                </span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 text-white drop-shadow-lg" />
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-2 border-cyan-300/50 text-white hover:bg-gradient-to-r hover:from-cyan-400/30 hover:via-blue-400/30 hover:to-purple-400/30 btn-enhanced backdrop-blur-md shadow-2xl font-bold">
              <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(siteConfig.defaultWhatsappText)}`}>
                <Phone className="mr-2 h-4 w-4 text-cyan-300 drop-shadow-lg" />
                <span className="bg-gradient-to-r from-cyan-100 to-white bg-clip-text text-transparent">
                  Hemen Bilgi Al
                </span>
              </a>
            </Button>
          </div>
          
          {/* Enhanced Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-8 h-12 border-2 border-cyan-300/70 rounded-full flex justify-center bg-gradient-to-b from-white/10 to-cyan-400/20 backdrop-blur-sm shadow-xl">
              <div className="w-2 h-4 bg-gradient-to-b from-white to-cyan-300 rounded-full mt-2 animate-pulse shadow-lg"></div>
            </div>
            <div className="text-center mt-2">
              <span className="text-xs text-white/80 font-mono bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                SCROLL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
