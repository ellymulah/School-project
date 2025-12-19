import { ArrowDown, MapPin, Calendar, User, GraduationCap } from 'lucide-react';
import heroImage from '@/assets/hero-fish-cages.jpg';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fish cage farming on Lake Victoria"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/80 via-ocean-medium/60 to-ocean-deep/90" />
      </div>

      {/* Animated wave overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
            fill="hsl(var(--background))"
            className="animate-wave"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-6">
            <GraduationCap className="w-4 h-4" />
            <span>BSc. Applied Computing Project</span>
          </div>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-up delay-100">
          Budalangi Fish Cage
          <span className="block text-teal mt-2">Market Linkage</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
          Connecting fish cage farmers directly with buyers through digital innovation
          for improved market access and profitability
        </p>

        {/* Project Info Cards */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-up delay-300">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white">
            <User className="w-4 h-4" />
            <span className="text-sm">Stephen Okubo</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Lake Victoria, Kenya</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">November 2025</span>
          </div>
        </div>

        {/* Supervisor info */}
        <p className="text-white/60 text-sm mb-8 animate-fade-up delay-400">
          Supervised by Dr. Mugoye | Reg No: 21/00442 | Department: SOT
        </p>

        {/* Scroll indicator */}
        <button
          onClick={() => document.getElementById('background')?.scrollIntoView({ behavior: 'smooth' })}
          className="animate-fade-up delay-500 inline-flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <span className="text-sm">Explore Project</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
