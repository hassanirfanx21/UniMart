import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export function LoginSignup() {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/catalogue');
  };
  
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-[#0a0e1a] to-[#151b2e]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Image */}
        <div className="relative hidden lg:block">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1653539465770-2d7120d830bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxhcHRvcCUyMHVuaXZlcnNpdHl8ZW58MXx8fHwxNzYxMTYwOTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Students on campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/80 to-[#0a0e1a]/80 flex items-center justify-center p-12">
            <div className="text-white text-center">
              <h2 className="text-4xl mb-4">Welcome to UNIMART</h2>
              <p className="text-xl text-[#cbd5e1]">
                Join the student marketplace revolution
              </p>
            </div>
          </div>
        </div>
        
        {/* Right Side - Form */}
        <div className="flex items-center justify-center p-8 bg-[#151b2e]">
          <motion.div 
            className="w-full max-w-md bg-[#0a0e1a] p-8 rounded-3xl shadow-2xl border border-[#1e293b]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="mb-8"
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-[#94a3b8]">
                {isLogin ? 'Sign in to continue to UNIMART' : 'Start trading with your campus community'}
              </p>
            </motion.div>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-[#cbd5e1]">First Name</Label>
                    <Input 
                      id="firstName" 
                      placeholder="John" 
                      className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-white placeholder:text-[#64748b]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-[#cbd5e1]">Last Name</Label>
                    <Input 
                      id="lastName" 
                      placeholder="Doe" 
                      className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-white placeholder:text-[#64748b]"
                    />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#cbd5e1]">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@university.edu" 
                  className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-white placeholder:text-[#64748b]"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#cbd5e1]">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-white placeholder:text-[#64748b]"
                />
              </div>
              
              {!isLogin && (
                <div className="flex items-start gap-2">
                  <Checkbox id="terms" className="mt-1 border-[#64748b]" />
                  <Label htmlFor="terms" className="text-sm text-[#94a3b8] cursor-pointer">
                    I agree to the Terms & Conditions and Privacy Policy
                  </Label>
                </div>
              )}
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] hover:from-[#2563eb] hover:to-[#0891b2] text-white rounded-lg shadow-lg shadow-[#3b82f6]/50"
                >
                  {isLogin ? 'Sign In' : 'Create Account'}
                </Button>
              </motion.div>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#1e293b]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-[#0a0e1a] text-[#64748b]">or continue with</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-[#cbd5e1] hover:bg-[#3b82f6]/20"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="rounded-lg bg-[#151b2e] border-[#3b82f6] text-[#cbd5e1] hover:bg-[#3b82f6]/20"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </Button>
              </div>
              
              <div className="text-center text-sm text-[#94a3b8]">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#3b82f6] hover:underline"
                >
                  {isLogin ? 'Sign Up' : 'Login'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
