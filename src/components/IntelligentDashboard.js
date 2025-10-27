import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  Shield,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function IntelligentDashboard() {
  const navigate = useNavigate();
  
  const handleDashboardAccess = () => {
    navigate('/login');
  };
  
  const features = [
    { icon: <BarChart3 className="w-5 h-5" />, text: "Real-time Analytics & Reporting" },
    { icon: <Users className="w-5 h-5" />, text: "360° Customer View" },
    { icon: <Target className="w-5 h-5" />, text: "Sales Pipeline Management" },
    { icon: <Zap className="w-5 h-5" />, text: "Automated Workflows" },
    { icon: <Shield className="w-5 h-5" />, text: "Enterprise Security" },
    { icon: <TrendingUp className="w-5 h-5" />, text: "Performance Insights" }
  ];

  return (
    <section id="dashboard" className="py-24 px-6 md:px-20 relative overflow-hidden">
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

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side - Enhanced Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 sm:space-y-12 pr-0 lg:pr-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-indigo-200 px-4 py-3 rounded-2xl text-sm font-semibold mb-6 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Intelligent Dashboard
                <motion.div
                  className="w-2 h-2 bg-lime-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
              >
                Smart{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 animate-gradient">
                  Business Intelligence
                </span>{" "}
                Dashboard
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8"
              >
                Unlock the power of your data with intelligent analytics and real-time reporting. 
                Make informed decisions, track performance metrics, and drive strategic growth 
                with comprehensive business intelligence tools.
              </motion.p>
            </div>

            {/* Enhanced Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-xl p-4 hover:bg-white/20 transition-all duration-300 group hover:shadow-xl"
                >
                  <motion.div 
                    className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <span className="text-white font-semibold text-lg">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Enhanced Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mb-8"
            >
              {[
                { number: "40%", label: "Faster Decisions", color: "from-lime-400 to-green-500" },
                { number: "85%", label: "Data Accuracy", color: "from-blue-400 to-cyan-500" },
                { number: "24/7", label: "Real-time Updates", color: "from-purple-400 to-pink-500" }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-200 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Enhanced CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <motion.button
                onClick={handleDashboardAccess}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 shadow-2xl shadow-cyan-500/30 flex items-center gap-4 group relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
                <BarChart3 className="w-6 h-6" />
                Access Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                onClick={handleDashboardAccess}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-emerald-400 hover:to-teal-500 transition-all duration-300 flex items-center gap-4 group shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <TrendingUp className="w-6 h-6" />
                View Analytics
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Enhanced Wider Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
            animate={{
              y: [0, -15, 0],
              rotateY: [0, 5, 0],
              rotateX: [0, 2, 0]
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              type: "spring",
              y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              rotateY: { duration: 12, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            {/* Enhanced Glow Effects */}
            <motion.div
              className="absolute -inset-10 bg-gradient-to-r from-indigo-400/40 via-purple-500/40 to-pink-500/40 rounded-[3rem] blur-3xl"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            {/* Main Dashboard Container */}
            <motion.div
              className="relative z-10 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 rounded-[2rem] p-8 border border-white/20 shadow-2xl shadow-indigo-500/40 backdrop-blur-xl w-full max-w-4xl"
              style={{ transformStyle: "preserve-3d", perspective: "1500px" }}
              whileHover={{ rotateY: 10, rotateX: -5, y: -8 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <motion.div 
                    className="w-4 h-4 bg-red-500 rounded-full shadow-lg shadow-red-500/50"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div 
                    className="w-4 h-4 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/50"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  />
                  <motion.div 
                    className="w-4 h-4 bg-green-500 rounded-full shadow-lg shadow-green-500/50"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  />
                </div>
                <motion.div 
                  className="text-white text-lg font-semibold flex items-center gap-2"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
                  CRM Live Dashboard
                </motion.div>
              </div>

              {/* Enhanced Revenue + Customer Cards */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { 
                    title: "Revenue Growth", 
                    value: "$2.8M", 
                    change: "+18%", 
                    color: "from-lime-400 to-green-500",
                    
                  },
                  { 
                    title: "Active Users", 
                    value: "14,322", 
                    change: "+256 today", 
                    color: "from-pink-500 to-purple-600",
                    
                  }
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 text-white shadow-2xl shadow-black/40 relative overflow-hidden`}
                    animate={{ 
                      scale: [1, 1.03, 1],
                      y: [0, -3, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="text-lg font-semibold mb-2 flex items-center gap-2">
                      {card.icon} {card.title}
                    </div>
                    <div className="text-3xl font-bold mb-1">{card.value}</div>
                    <div className="text-sm opacity-90">{card.change}</div>
                    <motion.div
                      className="absolute -bottom-4 -right-4 text-6xl opacity-20"
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 5, repeat: Infinity }}
                    >
                      {card.icon}
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Enhanced Animated Bar Chart */}
              <div className="bg-white/10 rounded-2xl p-6 border border-white/20 mb-8 backdrop-blur-sm">
                <div className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Sales Performance
                </div>
                <div className="flex items-end gap-3 h-32">
                  {[50, 75, 60, 90, 70, 85, 95, 80, 65, 75].map((h, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-gradient-to-t from-indigo-600 via-purple-600 to-pink-600 rounded-lg flex-1 relative overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{
                        duration: 1.5,
                        delay: idx * 0.15,
                        repeat: Infinity,
                        repeatType: "mirror",
                        repeatDelay: 2
                      }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent"
                        animate={{ y: ["0%", "100%", "0%"] }}
                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Enhanced Animated Line Chart */}
              <div className="bg-white/10 rounded-2xl p-6 border border-white/20 mb-8 backdrop-blur-sm relative overflow-hidden">
                <div className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Engagement Trend
                </div>
                <motion.svg
                  viewBox="0 0 300 80"
                  className="w-full h-20"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.path
                    d="M0,60 C50,40 80,70 120,30 C160,-10 200,50 240,20 C280,-10 300,40 300,40"
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </motion.svg>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Enhanced Activity Feed */}
              <div className="bg-white/10 rounded-2xl p-6 border border-white/20 backdrop-blur-sm">
                <div className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Recent Activities
                </div>
                <div className="space-y-4">
                  {[
                    { text: "New sales report generated", time: "2 min ago" },
                    { text: "Customer feedback received", time: "5 min ago" },
                    { text: "New order placed - $1,250", time: "12 min ago" },
                    { text: "Security check completed", time: "15 min ago" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.5, duration: 0.6, repeat: Infinity, repeatDelay: 6 }}
                      className="text-gray-200 flex items-center justify-between group hover:bg-white/5 p-2 rounded-lg transition-all duration-300"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          className="w-3 h-3 rounded-full bg-lime-400 shadow-lg shadow-lime-400/50"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.8 }}
                        />
                        <span className="text-sm">{item.text}</span>
                      </div>
                      <span className="text-xs text-gray-300">{item.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Elements Around Dashboard */}
            <motion.div
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-60"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
                y: [0, -10, 0]
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-2xl blur-xl opacity-60"
              animate={{ 
                scale: [1.2, 1, 1.2],
                rotate: [360, 180, 0],
                y: [0, 10, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, delay: 2 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}