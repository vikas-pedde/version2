import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, ChevronRight, Sprout, ChefHat, Landmark, HeartPulse, Cog, Film, Music, Compass, Sparkles, User, Star } from 'lucide-react';

export default function Match() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('explore');

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const categories = [
    { name: "Agriculture", desc: "Farming techniques and crop management.", icon: <Sprout size={28} />, color: "from-emerald-500 to-green-400" },
    { name: "Cooking", desc: "Culinary arts and restaurant operations.", icon: <ChefHat size={28} />, color: "from-orange-500 to-amber-400" },
    { name: "Engineering", desc: "Mechanical, software, and civil design.", icon: <Cog size={28} />, color: "from-blue-600 to-cyan-400" },
    { name: "Medical", desc: "Healthcare experiences and wellness.", icon: <HeartPulse size={28} />, color: "from-rose-500 to-red-400" }
  ];

  const recommendedMentors = [
    { name: "Robert Chen", role: "Retired Lead Engineer", match: "98%", bio: "30 years at Ford. Expert in complex tolerances.", color: "from-cyan-500 to-blue-600" },
    { name: "Sarah Jenkins", role: "Former CMO", match: "92%", bio: "Marketing veteran helping founders scale.", color: "from-pink-500 to-rose-500" }
  ];

  const filteredCategories = categories.filter(cat => cat.name.toLowerCase().includes(searchQuery.toLowerCase()) || cat.desc.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    // Light/Dark mode backgrounds applied
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden overflow-y-auto text-slate-900 dark:text-white font-sans scrollbar-hide">
      
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(8,145,178,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      <header className="relative z-20 p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto w-full">
        <motion.button 
          whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} 
          onClick={handleBackToHome} // Using the new smart router
          className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium">Back to Dashboard</span>
        </motion.button>
      </header>

      <main className="relative z-10 flex flex-col items-center px-6 pb-20 w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">Smart Match Directory</h1>
          <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">Find the perfect connection to share wisdom and gain new perspectives.</p>
        </div>

        {/* TOGGLE SWITCH */}
        <div className="flex bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-1.5 rounded-full mb-12 relative shadow-sm dark:shadow-lg">
          {['explore', 'recommended'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`relative px-8 py-3 rounded-full text-lg font-bold transition-colors z-10 ${activeTab === tab ? 'text-white' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-gray-200'}`}>
              {activeTab === tab && <motion.div layoutId="activeTabPill" className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full shadow-lg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative z-20 capitalize">{tab}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'explore' && (
            <motion.div key="explore" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full flex flex-col items-center">
              
              {/* Search Bar */}
              <div className="w-[90%] md:w-[80%] max-w-5xl mb-10 relative group">
                <div className="relative flex items-center bg-white/80 dark:bg-[#151b2b]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-2 shadow-xl">
                  <div className="pl-4 pr-2 text-cyan-500 dark:text-cyan-400"><Sparkles size={24} /></div>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="E.g., I need help with mechanical tolerances..." className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white text-lg py-4 px-2 placeholder-slate-400 dark:placeholder-gray-500" />
                  <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl font-semibold flex items-center shadow-md"><Search size={20} className="mr-2 hidden sm:block" /> Search</button>
                </div>
              </div>

              {/* Categories */}
              <div className="w-[90%] md:w-[80%] max-w-5xl flex flex-col gap-4">
                {filteredCategories.map((category, index) => (
                  <motion.div key={index} whileHover={{ scale: 1.01, x: 10 }} className="group cursor-pointer relative flex items-center justify-between p-6 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 rounded-2xl transition-all shadow-sm dark:shadow-lg">
                    <div className="flex items-center gap-6 z-10">
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${category.color} shadow-md`}><div className="text-white">{category.icon}</div></div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{category.name}</h2>
                        <p className="text-slate-500 dark:text-gray-400 font-medium">{category.desc}</p>
                      </div>
                    </div>
                    <div className="z-10 text-slate-400 dark:text-gray-500 group-hover:text-slate-800 dark:group-hover:text-white transform group-hover:translate-x-2 transition-all"><ChevronRight size={32} /></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'recommended' && (
            <motion.div key="recommended" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full flex flex-col items-center">
              <div className="w-[90%] md:w-[80%] max-w-5xl flex flex-col gap-6">
                
                {/* Mentors */}
                {recommendedMentors.map((mentor, index) => (
                  <motion.div key={index} whileHover={{ scale: 1.01 }} className="relative flex flex-col md:flex-row items-center justify-between p-8 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 rounded-3xl transition-all shadow-md dark:shadow-2xl">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 z-10 text-center md:text-left w-full">
                      <div className="relative">
                        <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${mentor.color} flex items-center justify-center shadow-lg p-1`}>
                          <div className="w-full h-full bg-slate-100 dark:bg-[#0B0F19] rounded-full flex items-center justify-center text-slate-400 dark:text-white/50"><User size={40} /></div>
                        </div>
                        <div className="absolute -bottom-3 -right-3 bg-white dark:bg-white/10 backdrop-blur-xl border border-slate-200 dark:border-white/20 px-3 py-1 rounded-full flex items-center shadow-lg"><Star size={14} className="text-amber-500 dark:text-amber-400 mr-1" fill="currentColor" /><span className="text-sm font-bold text-slate-800 dark:text-white">{mentor.match}</span></div>
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">{mentor.name}</h2>
                        <p className={`text-transparent bg-clip-text bg-gradient-to-r ${mentor.color} font-bold text-lg mb-4`}>{mentor.role}</p>
                        <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-lg max-w-2xl">"{mentor.bio}"</p>
                      </div>
                      <div className="mt-6 md:mt-0 flex-shrink-0">
                        <button className="bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white border border-slate-300 dark:border-white/20 px-8 py-4 rounded-full font-bold transition-all shadow-sm dark:shadow-lg flex items-center">
                          Connect Now <ChevronRight size={20} className="ml-2" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}