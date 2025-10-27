import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FeatureLanding from '../components/FeatureLanding';
import IntelligentDashboard from '../components/IntelligentDashboard';
import CustomerLanding from '../components/CustomerLanding';
import Pricing from '../components/Pricing';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Star,
  ChevronDown,
  Zap
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "features", "dashboard", "customers", "pricing"];
      const scrollY = window.scrollY + 100;
      
      // Header background on scroll
      setIsScrolled(window.scrollY > 50);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const testimonials = [
    { name: "Sarah Chen", role: "CTO at TechCorp", content: "EnterpriseCRM transformed our customer management. Efficiency increased by 40% in the first month!", rating: 5 },
    { name: "Marcus Johnson", role: "Sales Director", content: "The analytics dashboard provided insights we never knew we needed. Game changer!", rating: 5 },
    { name: "Emily Rodriguez", role: "Startup Founder", content: "From startup to scale-up, this platform grew with us. Incredible value.", rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      {/* Enhanced Visible Background Animations */}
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
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute border-2 border-indigo-400/70 bg-indigo-400/20 backdrop-blur-sm"
            style={{
              width: `${30 + i * 8}px`,
              height: `${30 + i * 8}px`,
              left: `${5 + i * 8}%`,
              top: `${15 + i * 6}%`,
              clipPath: i % 4 === 0 ? 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' : 
                        i % 4 === 1 ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' :
                        i % 4 === 2 ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' : 'none',
              borderRadius: i % 4 === 3 ? '50%' : '0'
            }}
            animate={{
              rotate: [0, 180, 360],
              y: [0, -80, 0],
              x: [0, 40, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.3, 1]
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
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-indigo-400/50 rounded-full"
        />
        
        <motion.div
          animate={{
            scale: [1, 2, 1],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeOut",
            delay: 2
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-purple-400/40 rounded-full"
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

      {/* Header */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-2xl" 
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex justify-between items-center px-6 md:px-16 py-4">
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("home")}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-wide">
              <span className="text-indigo-400">Enterprise</span>
              <span className="text-white">CRM</span>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { name: "features", id: "features" },
              { name: "analytics", id: "dashboard" },
              { name: "customers", id: "customers" },
              { name: "pricing", id: "pricing" }
            ].map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 transition-all duration-300 ${
                  activeSection === item.id 
                    ? "text-white font-semibold" 
                    : "text-gray-400 hover:text-white"
                }`}
                whileHover={{ y: -2 }}
              >
                {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full"
                  />
                )}
              </motion.button>
            ))}
            <div className="flex items-center space-x-4 ml-6">
              <motion.button 
                className="text-gray-300 hover:text-white transition font-medium px-4 py-2 rounded-lg hover:bg-white/5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
              >
                Log in
              </motion.button>
              <motion.button 
                className="bg-gradient-to-r from-lime-400 to-lime-500 text-black px-6 py-2.5 rounded-lg font-semibold hover:from-lime-300 hover:to-lime-400 transition shadow-lg shadow-lime-500/25"
                whileHover={{ scale: 1.05, shadow: "0 10px 30px rgba(163, 230, 53, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
              >
                Get Started Free
              </motion.button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button 
            className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Enhanced Mobile Menu */}
        <motion.nav 
          initial={false} 
          animate={isMenuOpen ? "open" : "closed"}
          variants={{
            open: { opacity: 1, height: "auto" },
            closed: { opacity: 0, height: 0 }
          }} 
          className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
        >
          <div className="px-6 py-6 space-y-4">
            {[
              { name: "features", id: "features" },
              { name: "customers", id: "customers" },
              { name: "analytics", id: "dashboard" },
              { name: "pricing", id: "pricing" }
            ].map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                  activeSection === item.id 
                    ? "bg-indigo-500/20 text-white font-semibold border-l-4 border-indigo-400" 
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
                whileHover={{ x: 10 }}
              >
                {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
              </motion.button>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <motion.button 
                className="w-full text-gray-300 hover:text-white transition py-3 rounded-lg hover:bg-white/5"
                whileTap={{ scale: 0.95 }}
                onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
              >
                Log in
              </motion.button>
              <motion.button 
                className="w-full bg-gradient-to-r from-lime-400 to-lime-500 text-black px-4 py-3 rounded-lg font-semibold hover:from-lime-300 hover:to-lime-400 transition"
                whileTap={{ scale: 0.95 }}
                onClick={() => { navigate('/register'); setIsMenuOpen(false); }}
              >
                Get Started Free
              </motion.button>
            </div>
          </div>
        </motion.nav>
      </motion.header>

      {/* Enhanced Hero Section */}
      <section id="home" className="min-h-screen pt-32 pb-20 px-6 md:px-20 flex items-center relative">
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - CRM Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6"
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-200">Rated 4.9/5 by 2,000+ businesses</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 40 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.2 }} 
              className="text-5xl md:text-7xl font-extrabold leading-tight text-white"
            >
              Transform Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 animate-gradient">
                Customer Experience
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.4, duration: 0.8 }} 
              className="text-xl md:text-2xl text-gray-200 leading-relaxed"
            >
              Enterprise-grade CRM platform that unifies customer data, automates workflows, and drives growth with AI-powered insights.
            </motion.p>

            {/* Enhanced CTA Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.6, duration: 0.8 }} 
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button 
                className="bg-gradient-to-r from-lime-400 to-lime-500 text-black px-8 py-4 rounded-xl font-semibold text-lg hover:from-lime-300 hover:to-lime-400 transition shadow-2xl shadow-lime-500/25 flex items-center gap-3 group"
                whileHover={{ scale: 1.05, shadow: "0 20px 40px rgba(163, 230, 53, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button 
                className="border border-white/30 bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition flex items-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("features")}
              >
                Explore Features
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </motion.button>
            </motion.div>


          </motion.div>

          {/* Right Side - Enhanced Big Image */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="relative flex items-center justify-center lg:justify-end w-full lg:w-[100%] min-h-[900px] lg:min-h-[900px]"
>
  <motion.div
    className="relative w-full max-w-[800px] h-full flex items-center justify-center"
    animate={{ y: [0, -15, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Main Glow Effect */}
    <motion.div
      className="absolute -inset-10 bg-gradient-to-r from-indigo-400/30 via-purple-500/30 to-pink-500/30 rounded-3xl blur-3xl"
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Secondary Glow */}
    <motion.div
      className="absolute -inset-8 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-3xl blur-2xl"
      animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />

    {/* Main Image */}
    <motion.img
      src="/download (1).png"
      alt="CRM Dashboard"
      className="relative z-10 w-full min-h-[600px] lg:min-h-[600px] object-cover rounded-3xl shadow-2xl"
      initial={{ scale: 1.1 }}
      animate={{ scale: 1.05 }}
      transition={{ duration: 1, delay: 0.5 }}
      whileHover={{
        scale: 1.08,
        transition: { duration: 0.3 },
      }}
    />

    {/* Bottom Glow Reflection */}
    <motion.div
      className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-indigo-500/15 to-transparent z-0 rounded-3xl"
      animate={{ opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.div>
</motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => scrollToSection("features")}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronDown className="w-6 h-6 text-gray-300 hover:text-white transition-colors" />
        </motion.div>
      </section>

      {/* Features Section */}
      <FeatureLanding />

      {/* Intelligent Dashboard Section */}
      <IntelligentDashboard />

      {/* Customer Management Section */}
      <CustomerLanding />

      {/* Pricing Section */}
      <Pricing />

      {/* Enhanced Footer */}
      <footer className="py-12 px-6 md:px-20 border-t border-white/20 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="flex items-center space-x-2 mb-6 md:mb-0"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl font-bold">
                <span className="text-indigo-400">Enterprise</span>
                <span className="text-white">CRM</span>
              </h1>
            </motion.div>
            
            <div className="text-gray-300 text-sm">
              © {new Date().getFullYear()} EnterpriseCRM. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Enhanced Section Component
function Section({ id, title, description, icon, variant = "default" }) {
  return (
    <section id={id} className="py-20 px-6 md:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl mb-6"
          >
            {icon}
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6" 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.2 }} 
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-200 max-w-2xl mx-auto" 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.4 }} 
            viewport={{ once: true }}
          >
            {description}
          </motion.p>
        </div>

        {variant === "image" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-3xl blur-3xl" />
          
          </motion.div>
        )}
      </div>
    </section>
  );
}