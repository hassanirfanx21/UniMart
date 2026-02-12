import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from './icons';
import { motion } from 'motion/react';

export function Homepage() {
  const navigate = useNavigate();
  
  return (
    <div className="h-screen w-full overflow-hidden bg-gradient-to-br from-[#0a0e1a] via-[#151b2e] to-[#1e293b] relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#06b6d4]/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <section className="h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <motion.div 
                className="inline-block mb-4 px-4 py-2 bg-[#3b82f6]/20 rounded-full border border-[#3b82f6]"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-[#e2e8f0] text-sm">🎓 Built for Students</span>
              </motion.div>
              <motion.h1 
                className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                The Marketplace for <span className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent">Students</span>.
              </motion.h1>
              <motion.p 
                className="text-xl text-[#cbd5e1] mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Join thousands of students buying, selling, and trading everything from textbooks to tech. 
                Built for your campus community, designed for trust and convenience.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={() => navigate('/catalogue')}
                    size="lg" 
                    className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] hover:from-[#2563eb] hover:to-[#0891b2] text-white rounded-full px-8 text-lg group shadow-lg shadow-[#3b82f6]/50"
                  >
                    Start Trading
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={() => navigate('/login')}
                    size="lg" 
                    variant="outline"
                    className="border-2 border-[#3b82f6] text-[#e2e8f0] hover:bg-[#3b82f6]/20 rounded-full px-8 text-lg"
                  >
                    Sign Up Free
                  </Button>
                </motion.div>
              </motion.div>
              
              {/* Stats */}
              <motion.div 
                className="grid grid-cols-3 gap-6 mt-12 max-w-md mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {[
                  { value: '10K+', label: 'Students' },
                  { value: '50+', label: 'Universities' },
                  { value: '25K+', label: 'Items' }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    className="text-center lg:text-left"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-3xl text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-[#94a3b8]">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            {/* Right Image */}
            <motion.div 
              className="hidden lg:block"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] rounded-3xl blur-3xl opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.4, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div 
                  className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#3b82f6]/30"
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1620650764255-6797e68c7904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2FtcHVzfGVufDF8fHx8MTc2MTA1NTc4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Students studying" 
                    className="w-full h-[500px] object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
