import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Globe,
} from "lucide-react";

export default function FeatureLanding() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(null);

  const features = [
    {
      icon: <BarChart3 className="w-8 h-8 text-white" />,
      title: "Real-time Analytics",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      description:
        "Get instant insights with live data visualization and track metrics in real-time.",
      backContent:
        "Harness AI-powered analytics to predict trends, optimize decisions, and visualize live KPIs effortlessly.",
      stats: "40% faster decisions",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: "Customer Management",
      image:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
      description:
        "Manage, analyze, and engage customers seamlessly from one dashboard.",
      backContent:
        "Empower your sales team with automated lead tracking, smart reminders, and deep customer insights.",
      stats: "85% customer retention",
      gradient: "from-pink-500 to-purple-500",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      title: "Performance Metrics",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      description:
        "Visualize KPIs and drive productivity through real-time performance dashboards.",
      backContent:
        "Track goals, measure progress, and gain deep insights into team and business performance.",
      stats: "60% productivity boost",
      gradient: "from-emerald-400 to-teal-500",
    },
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: "Secure & Compliant",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80",
      description:
        "Advanced data protection with multi-layered security and compliance standards.",
      backContent:
        "Built with bank-level encryption, GDPR compliance, and end-to-end user data safety.",
      stats: "99.9% security uptime",
      gradient: "from-violet-500 to-fuchsia-500",
    },
    {
      icon: <Zap className="w-8 h-8 text-white" />,
      title: "Automated Workflows",
      image:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=900&q=80",
      description:
        "Save time with AI-powered automation tools for smarter business execution.",
      backContent:
        "Create complex workflows with multi-step triggers, auto-notifications, and app integration.",
      stats: "70% time savings",
      gradient: "from-amber-400 to-orange-500",
    },
    {
      icon: <Globe className="w-8 h-8 text-white" />,
      title: "Global Support",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
      description:
        "We provide 24/7 worldwide assistance to keep your operations running.",
      backContent:
        "Dedicated global teams ensure seamless multilingual support with fast response times.",
      stats: "<2min response time",
      gradient: "from-cyan-400 to-blue-500",
    },
  ];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section id="features" className="relative py-24 px-6 md:px-16 overflow-hidden">
      
      {/* Enhanced Background Effects - Same as Landing Page */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main Animated Gradient Waves */}
        <motion.div 
          animate={{ 
            x: ['-100%', '200%'],
            rotate: [0, 180]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-20 -left-20 w-[150%] h-96 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent transform -skew-y-12 blur-xl"
        />
        
        <motion.div 
          animate={{ 
            x: ['200%', '-100%'],
            rotate: [180, 0]
          }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -bottom-20 -right-20 w-[150%] h-96 bg-gradient-to-r from-transparent via-purple-500/35 to-transparent transform skew-y-12 blur-xl"
        />

        {/* Large Pulsing Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/50 to-pink-500/40 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-indigo-500/50 to-blue-500/40 rounded-full blur-3xl"
        />

        {/* Additional Moving Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-400/30 to-blue-400/25 rounded-full blur-2xl"
        />

        {/* Enhanced Geometric Shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute bg-indigo-400/20 backdrop-blur-sm"
            style={{
              width: `${30 + i * 8}px`,
              height: `${30 + i * 8}px`,
              left: `${5 + i * 10}%`,
              top: `${15 + i * 8}%`,
              clipPath: i % 3 === 0 ? 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' : 
                        i % 3 === 1 ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' : 'none',
              borderRadius: i % 3 === 2 ? '50%' : '0'
            }}
            animate={{
              rotate: [0, 180, 360],
              y: [0, -60, 0],
              x: [0, 30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}

        {/* Enhanced Grid with More Visibility */}
        <motion.div 
          className="absolute inset-0"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.4) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(99, 102, 241, 0.4) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 0 0',
          }} />
        </motion.div>

        {/* Enhanced Floating Particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full shadow-lg shadow-indigo-400/60"
            animate={{
              y: [0, -150, 0],
              x: [0, Math.random() * 80 - 40, 0],
              opacity: [0, 1, 0],
              scale: [0.8, 1.8, 0.8],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Pulsing Rings */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-indigo-400/30 rounded-full"
        />
        
        <motion.div
          animate={{
            scale: [1, 2, 1],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeOut",
            delay: 2
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-purple-400/30 rounded-full"
        />

        {/* Additional Background Elements */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-2xl"
        />

        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1.1, 1, 1.1],
            }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-10 left-10 w-52 h-52 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"
        />

        {/* Subtle Background Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent" />
      </div>

      {/* Title Section */}
      <div className="max-w-6xl mx-auto text-center mb-16 relative z-10">
        <motion.h2
          className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Powerful{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            CRM Features
          </span>
        </motion.h2>
        <motion.p
          className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Discover advanced tools designed to streamline your workflow, boost productivity, and drive exceptional results for your business.
        </motion.p>
      </div>

      {/* Card Carousel */}
      <div className="relative w-full overflow-hidden z-10">
        <div className="flex justify-center items-center h-[600px] sm:h-[700px] lg:h-[800px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="relative w-full max-w-[900px] lg:max-w-[1000px] h-[500px] sm:h-[600px] lg:h-[700px] perspective-1000 mx-4"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: flipped === current ? 180 : 0 }}
                transition={{ duration: 1, type: "spring" }}
                onClick={() =>
                  setFlipped(flipped === current ? null : current)
                }
                whileHover={{ scale: 1.05, y: -12 }}
              >
                {/* FRONT SIDE */}
                <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{ backfaceVisibility: "hidden" }}>
                  <img
                    src={features[current].image}
                    alt={features[current].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="relative z-10 h-full flex flex-col justify-center p-6 sm:p-12 text-center">
                    <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-4 sm:p-8 border border-white/20">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                        {features[current].title}
                      </h3>
                      <p className="text-gray-200 text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto">
                        {features[current].description}
                      </p>
                      <div className="flex items-center justify-center gap-6 mb-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-lime-400">{features[current].stats}</div>
                          <div className="text-sm text-gray-300">Performance Boost</div>
                        </div>
                        <div className="w-px h-12 bg-white/20"></div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-indigo-400">24/7</div>
                          <div className="text-sm text-gray-300">Always Available</div>
                        </div>
                      </div>
                      <motion.span 
                        className="inline-flex items-center gap-2 text-indigo-300 text-lg font-medium"
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Click to explore features
                        <span className="text-2xl">→</span>
                      </motion.span>
                    </div>
                  </div>
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 border border-white/20 p-12 flex flex-col justify-center text-center shadow-2xl" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 sm:p-10 border border-white/10">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 sm:mb-8">
                      {features[current].title}
                    </h3>
                    <p className="text-gray-100 text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
                      {features[current].backContent}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                        <div className="text-2xl font-bold text-lime-400 mb-1">{features[current].stats}</div>
                        <div className="text-sm text-gray-300">Improvement Rate</div>
                      </div>
                      <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                        <div className="text-2xl font-bold text-indigo-400 mb-1">Enterprise</div>
                        <div className="text-sm text-gray-300">Grade Security</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center gap-4">
                      <motion.button
                        className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Zap className="w-5 h-5" />
                        Try Feature
                      </motion.button>
                      <motion.button
                        className="bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <BarChart3 className="w-5 h-5" />
                        View Demo
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {features.map((_, i) => (
            <motion.div
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-4 h-4 rounded-full cursor-pointer transition-all ${
                current === i
                  ? "bg-indigo-400 shadow-md shadow-indigo-400/50"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}