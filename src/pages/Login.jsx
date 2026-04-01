import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Award, Mail, Lock, User } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  // State to track where the user is in the flow
  const [step, setStep] = useState(1); // 1 = Role Selection, 2 = Form
  const [role, setRole] = useState(null); // 'mentor' or 'learner'
  const [isSignUp, setIsSignUp] = useState(true); // Toggle between Sign Up and Log In

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

 const handleSubmit = (e) => {
    e.preventDefault();
    // Save the role to local storage so the rest of the app knows who is logged in!
    localStorage.setItem('userRole', role); 
    
    if (role === 'mentor') {
      navigate('/home');
    } else {
      navigate('/learner-home');
    }
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ 
        backgroundImage: "url('https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2047&auto=format&fit=crop')",
      }}
    >
      {/* Dark overlay to make the background image moody and ensure the text is readable */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* The Glassmorphism Card */}
      <motion.div 
        layout
        className="relative z-10 w-full max-w-md p-8 mx-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl overflow-hidden"
      >
        <AnimatePresence mode="wait">
          
          {/* STEP 1: ROLE SELECTION */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Mentor Mosaic</h1>
                <p className="text-gray-200 text-lg">How would you like to join us today?</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => handleRoleSelection('mentor')}
                  className="w-full group relative flex items-center p-6 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl transition-all duration-300"
                >
                  <div className="bg-brand text-white p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform">
                    <Award size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-bold text-lg">I am a Mentor</h3>
                    <p className="text-gray-300 text-sm">I want to share my legacy and skills.</p>
                  </div>
                </button>

                <button 
                  onClick={() => handleRoleSelection('learner')}
                  className="w-full group relative flex items-center p-6 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl transition-all duration-300"
                >
                  <div className="bg-blue-500 text-white p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform">
                    <BookOpen size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-bold text-lg">I am a Learner</h3>
                    <p className="text-gray-300 text-sm">I am seeking guidance and wisdom.</p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: LOGIN / SIGNUP FORM */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <button 
                onClick={() => setStep(1)}
                className="flex items-center text-gray-300 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft size={18} className="mr-2" /> Back
              </button>

              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="text-gray-300">
                  Ready to connect as a <span className="text-brand font-semibold capitalize">{role}</span>?
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Only show Name field if they are signing up */}
                {isSignUp && (
                  <div className="relative">
                    <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      required
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    required
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                  />
                </div>

                <div className="relative">
                  <Lock size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="password" 
                    placeholder="Password" 
                    required
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 mt-4 bg-brand text-white rounded-xl font-bold text-lg hover:bg-brand-dark transition-colors duration-300 shadow-[0_0_15px_rgba(217,119,6,0.4)] hover:shadow-[0_0_25px_rgba(217,119,6,0.6)]"
                >
                  {isSignUp ? 'Join the Community' : 'Log In'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400">
                  {isSignUp ? "Already have an account?" : "Don't have an account?"}{' '}
                  <button 
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-brand font-semibold hover:text-white transition-colors"
                  >
                    {isSignUp ? 'Log in' : 'Sign up'}
                  </button>
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </div>
  );
}