import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Heart,
  MessageCircle,
  Target,
  Star,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";

export default function CustomerLanding() {
  return (
    <section id="customers" className="relative py-28 px-6 md:px-20 overflow-hidden">
      {/* Floating Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Gradient Blobs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[25rem] h-[25rem] bg-purple-400/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-[20rem] h-[20rem] bg-pink-400/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto relative z-10 text-center space-y-10">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-purple-300 px-5 py-3 rounded-2xl text-sm font-semibold shadow-lg"
          whileHover={{ scale: 1.05, y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <Sparkles className="w-4 h-4" />
          Customer Experience Hub
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Build Lasting{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600">
            Customer Relationships
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Create meaningful connections with your customers through personalized experiences.
          Build trust, foster loyalty, and turn every interaction into an opportunity
          for long-term business growth and success.
        </motion.p>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[
            {
              icon: <Heart className="w-5 h-5" />,
              text: "360° Customer Profiles",
              color: "from-purple-500 to-pink-600",
            },
            {
              icon: <MessageCircle className="w-5 h-5" />,
              text: "Smart Omnichannel Chat",
              color: "from-pink-500 to-rose-600",
            },
            {
              icon: <Target className="w-5 h-5" />,
              text: "AI-Powered Insights",
              color: "from-rose-500 to-red-500",
            },
            {
              icon: <Star className="w-5 h-5" />,
              text: "Customer Happiness Score",
              color: "from-purple-600 to-indigo-600",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 hover:bg-white/20 shadow-md hover:shadow-2xl transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -3 }}
            >
              <div
                className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-[15deg] transition-transform duration-500`}
              >
                {feature.icon}
              </div>
              <span className="text-white font-semibold text-lg text-center">
                {feature.text}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4 pt-10 px-4"
        >
          <motion.button
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-4 rounded-3xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-rose-400 hover:to-pink-500 transition-all duration-300 flex items-center gap-3 group relative overflow-hidden"
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
            <Target className="w-6 h-6" />
            Build Connections
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-3xl font-bold text-lg hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 flex items-center gap-3 group shadow-lg"
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles className="w-6 h-6" />
            Explore Solutions
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
