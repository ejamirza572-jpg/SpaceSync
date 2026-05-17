import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Box, 
  ShoppingBag, 
  User, 
  Plus, 
  Sparkles, 
  Scan, 
  Layout, 
  Palette,
  Mic,
  Search,
  Heart,
  ChevronRight,
  TrendingUp,
  Clock,
  Settings,
  CreditCard,
  Package,
  Info
} from 'lucide-react';
import { cn } from './lib/utils';
import { MOCK_FURNITURE, THEMES } from './constants';
import { Theme, Furniture, DesignProject } from './types';
import { geminiService } from './services/geminiService';

// --- Specialized 3D Components ---
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Environment, ContactShadows } from '@react-three/drei';

function ModelViewer({ modelUrl }: { modelUrl: string }) {
  // Simple cube placeholder if no real model
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#6366F1" />
    </mesh>
  );
}

// --- Screen Components ---

const Onboarding = ({ onFinish }: { onFinish: () => void }) => (
  <div className="relative h-full w-full flex flex-col items-center justify-center p-8 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center">
    <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-10 text-center space-y-8"
    >
      <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[24px] mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.3)]">
        <span className="text-3xl font-bold text-white font-display">SS</span>
      </div>
      <div className="space-y-4">
        <h1 className="text-5xl font-display font-medium tracking-tighter text-white">SpaceSync</h1>
        <p className="text-white/60 text-lg max-w-sm mx-auto leading-relaxed font-light">
          Redefine your living space with AI-driven precision and immersive 3D technology.
        </p>
      </div>
      <button 
        onClick={onFinish}
        className="mt-4 px-10 py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all shadow-xl w-full text-sm uppercase tracking-widest"
      >
        Enter Workspace
      </button>
    </motion.div>
  </div>
);

const Dashboard = () => (
  <div className="p-6 space-y-10 pb-28">
    <header className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="font-bold text-white text-[10px]">SS</span>
        </div>
        <div>
          <h2 className="text-2xl font-display font-medium tracking-tight">SpaceSync</h2>
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Designer Suite</p>
        </div>
      </div>
      <div className="w-11 h-11 rounded-full p-[1px] bg-gradient-to-br from-indigo-500/50 to-purple-500/50">
        <div className="w-full h-full rounded-full bg-obsidian overflow-hidden p-0.5">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full rounded-full" />
        </div>
      </div>
    </header>

    {/* Quick Action Bento */}
    <div className="grid grid-cols-2 gap-4">
      <button className="glass p-6 rounded-[32px] flex flex-col items-start gap-4 hover:border-white/20 transition-all group overflow-hidden relative text-left">
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl -mr-8 -mt-8" />
        <div className="p-3 bg-white/5 rounded-2xl text-white group-hover:scale-110 transition-transform relative z-10">
          <Scan className="w-5 h-5" />
        </div>
        <div className="relative z-10">
          <span className="block font-medium text-lg">Room Scan</span>
          <span className="text-white/40 text-xs">AI spatial mapping</span>
        </div>
      </button>
      <button className="glass p-6 rounded-[32px] flex flex-col items-start gap-4 hover:border-white/20 transition-all group overflow-hidden relative text-left">
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl -mr-8 -mt-8" />
        <div className="p-3 bg-white/5 rounded-2xl text-white group-hover:scale-110 transition-transform relative z-10">
          <Plus className="w-5 h-5" />
        </div>
        <div className="relative z-10">
          <span className="block font-medium text-lg">New Scene</span>
          <span className="text-white/40 text-xs">Start from scratch</span>
        </div>
      </button>
    </div>

    {/* Featured Themes */}
    <section className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">Collections</h3>
        <button className="text-indigo-400 text-xs font-semibold">Explore All</button>
      </div>
      <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6">
        {THEMES.map(theme => (
          <div key={theme.id} className="min-w-[240px] h-[300px] rounded-[32px] overflow-hidden relative glass group cursor-pointer border-white/5">
            <img src={theme.image} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-all duration-1000 grayscale-[0.3]" alt={theme.name} />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/40 to-transparent text-left">
              <h4 className="font-display text-xl font-medium tracking-tight">{theme.name}</h4>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1 font-bold">Curated Styles</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Recent Projects */}
    <section className="space-y-6">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 px-1">Your Designs</h3>
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="glass p-4 rounded-[28px] flex items-center gap-4 group cursor-pointer hover:border-white/20 transition-all">
            <div className="w-20 h-20 rounded-2xl bg-white/5 overflow-hidden border border-white/5">
              <img src={`https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=200&sig=${i}`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="Project" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium tracking-tight">Manhattan Loft - Studio {i === 1 ? 'A' : 'B'}</h4>
              <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mt-1">Edited 2 hours ago</p>
            </div>
            <button className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/20 group-hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Workspace = () => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showAI, setShowAI] = useState(false);
  const [showAssets, setShowAssets] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="h-full flex flex-col relative">
      {/* 3D Scene Viewport */}
      <div className="flex-1 bg-onyx relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(40,40,40,0.4)_0%,_rgba(10,10,10,1)_100%)] pointer-events-none" />
        
        <Canvas shadows camera={{ position: [5, 5, 5], fov: 45 }}>
          <Stage environment="city" intensity={0.5}>
            <ModelViewer modelUrl="" />
          </Stage>
          <ContactShadows position={[0, -1, 0]} opacity={0.6} scale={10} blur={2} />
          <OrbitControls makeDefault />
        </Canvas>

        {/* Floating Controls */}
        <div className="absolute top-6 left-6 right-6 flex justify-between pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-3">
            <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/5 transition-colors">
              <Clock className="w-5 h-5 text-white/40" />
            </button>
            <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 text-left">Manhattan Loft • V2</span>
            </div>
          </div>
          <div className="pointer-events-auto">
            <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-white/40" />
            </button>
          </div>
        </div>

        {/* Interactive AR/Action Dock */}
        <div className="absolute top-24 right-6 flex flex-col gap-2 pointer-events-none">
          <button className="pointer-events-auto w-12 h-12 glass rounded-2xl flex flex-col items-center justify-center hover:bg-white/10 transition-all group">
            <Scan className="w-5 h-5 text-white/60 group-hover:scale-110 transition-transform" />
            <span className="text-[8px] font-bold mt-1 text-white/40 uppercase">AR</span>
          </button>
        </div>

        {/* Interaction Bar */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4">
          <AnimatePresence>
            {showAI && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="glass rounded-[32px] p-6 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/60">Design Intelligence</h4>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-white/80 leading-relaxed font-light">"Try adding a <span className="font-bold text-white uppercase italic">Vitra Eames</span> chair. Its curved profile will balance the sharp industrial lines."</p>
                  <div className="flex gap-2">
                    <button className="text-[10px] bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider">Apply</button>
                    <button onClick={() => setShowAI(false)} className="text-[10px] bg-white/5 border border-white/10 text-white/40 px-4 py-2 rounded-xl font-bold uppercase tracking-wider">Dismiss</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowAssets(!showAssets)}
              className="flex-1 glass h-16 rounded-[24px] flex items-center px-6 gap-4 hover:bg-white/5 transition-all text-left"
            >
              <div className="p-2 bg-indigo-500/20 rounded-xl">
                <Layout className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <span className="block font-medium text-sm">Library</span>
                <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Assets</span>
              </div>
            </button>
            <button 
              onClick={() => setShowAI(!showAI)}
              className={cn(
                "w-16 h-16 rounded-[24px] flex items-center justify-center transition-all",
                showAI ? "bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]" : "glass hover:bg-white/5"
              )}
            >
              <Sparkles className="w-6 h-6" />
            </button>
            <button 
              onMouseDown={() => setIsRecording(true)}
              onMouseUp={() => setIsRecording(false)}
              className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center transition-all",
                isRecording ? "bg-red-500 scale-110 shadow-[0_0_25px_rgba(239,68,68,0.4)]" : "glass hover:bg-white/5"
              )}
            >
              <Mic className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Asset Drawer */}
      <AnimatePresence>
        {showAssets && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAssets(false)}
              className="absolute inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 inset-x-0 h-[65vh] bg-obsidian border-t border-white/5 rounded-t-[48px] z-[70] p-8 flex flex-col gap-8 shadow-[0_-20px_50px_rgba(0,0,0,1)]"
            >
              <div className="w-12 h-1 glass rounded-full self-center bg-white/20" />
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-display font-medium tracking-tight">Design Library</h3>
                  <div className="flex gap-2">
                    {['Filter', 'Sort'].map(cat => (
                      <button key={cat} className="text-[10px] px-4 py-2 glass rounded-full text-white/40 uppercase font-bold tracking-widest hover:text-white transition-colors">{cat}</button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 overflow-y-auto no-scrollbar max-h-[45vh]">
                  {MOCK_FURNITURE.map(item => (
                    <div key={item.id} className="glass p-3 rounded-[28px] space-y-3 cursor-pointer hover:border-white/20 transition-all text-left">
                      <div className="aspect-square rounded-2xl overflow-hidden relative bg-onyx border border-white/5">
                        <img src={item.image} className="w-full h-full object-contain p-3" alt={item.name} />
                        <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full glass-light flex items-center justify-center">
                          <Plus className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="px-1">
                        <h5 className="font-medium text-[11px] line-clamp-1 uppercase tracking-wider">{item.name}</h5>
                        <p className="text-indigo-400 text-xs font-bold mt-0.5">${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const Marketplace = () => (
  <div className="p-6 space-y-10 pb-28 h-full overflow-y-auto no-scrollbar">
    <header className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-display font-medium tracking-tight">Marketplace</h2>
        <div className="w-10 h-10 glass rounded-full flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-indigo-400" />
        </div>
      </div>
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-indigo-400 transition-colors" />
        <input 
          type="text" 
          placeholder="Search collections..." 
          className="w-full h-14 glass rounded-full pl-12 pr-6 text-sm focus:outline-none focus:border-white/20 transition-all font-light"
        />
      </div>
    </header>

    {/* Featured Vendor */}
    <div className="glass p-6 rounded-[32px] flex items-center gap-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-12 -mt-12" />
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
         <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" alt="Vendor" />
      </div>
      <div className="flex-1 relative z-10">
        <h4 className="font-display font-bold text-lg tracking-tight text-gradient">NordicLiving Premium</h4>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-1 h-1 rounded-full bg-emerald-500" />
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Authorized Partner</p>
        </div>
      </div>
      <button className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>

    {/* Product Grid */}
    <div className="space-y-6">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 px-1">Curated Items</h3>
      <div className="grid grid-cols-1 gap-6">
        {MOCK_FURNITURE.map(item => (
          <motion.div 
            whileTap={{ scale: 0.98 }}
            key={item.id} 
            className="glass flex gap-6 p-4 rounded-[32px] group"
          >
            <div className="relative w-32 h-32 rounded-2xl overflow-hidden shrink-0 bg-onyx border border-white/5">
              <img src={item.image} className="w-full h-full object-contain p-2" alt={item.name} />
              <button className="absolute bottom-2 right-2 w-8 h-8 rounded-full glass-light flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-all">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 py-1 flex flex-col justify-between">
              <div>
                <h5 className="font-medium text-lg tracking-tight leading-tight">{item.name}</h5>
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mt-1">{item.vendor}</p>
              </div>
              <div className="flex items-center justify-between text-left">
                <span className="text-indigo-400 font-bold text-lg">${item.price}</span>
                <button className="w-8 h-8 rounded-full glass-light flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const Profile = () => (
  <div className="p-6 space-y-10 pb-28 h-full overflow-y-auto no-scrollbar">
    <header className="text-center pt-8 space-y-6">
      <div className="w-28 h-28 rounded-[40px] glass border-white/10 mx-auto relative group overflow-hidden shadow-2xl">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Profile" className="w-full h-full" />
        <div className="absolute inset-0 bg-indigo-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-display font-medium tracking-tight">Alex Thorne</h2>
        <div className="flex items-center justify-center gap-2 mt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Space Enthusiast • Pro Tier</p>
        </div>
      </div>
    </header>

    <div className="space-y-3">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 px-2 mb-2 text-left">Management</h3>
      {[
        { icon: Layout, label: 'Design Projects', count: '12' },
        { icon: Heart, label: 'Wishlist Items', count: '48' },
        { icon: CreditCard, label: 'Payment Methods', count: '2' },
        { icon: Package, label: 'Orders & Tracking', count: '3' },
        { icon: Settings, label: 'Preferences' },
        { icon: Info, label: 'About SpaceSync' },
      ].map((item, idx) => (
        <button key={idx} className="w-full glass p-5 rounded-[28px] flex items-center justify-between hover:bg-white/5 transition-all text-left group">
          <div className="flex items-center gap-5">
            <div className="p-2.5 bg-white/5 rounded-2xl text-white/40 group-hover:text-white transition-colors">
              <item.icon className="w-5 h-5" />
            </div>
            <span className="font-medium text-white/70 group-hover:text-white">{item.label}</span>
          </div>
          <div className="flex items-center gap-3">
            {item.count && <span className="text-[10px] px-2.5 py-1 glass rounded-lg text-white/40 font-bold">{item.count}</span>}
            <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white transition-colors" />
          </div>
        </button>
      ))}
    </div>

    <button className="w-full h-18 rounded-[32px] border border-white/5 font-bold text-[10px] uppercase tracking-widest text-white/20 hover:text-white hover:border-white/20 hover:bg-white/5 mt-8 transition-all">
      Sign Out Designer
    </button>
  </div>
);

// --- Root Component ---

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'workspace' | 'market' | 'profile'>('home');

  if (!hasStarted) {
    return <Onboarding onFinish={() => setHasStarted(true)} />;
  }

  return (
    <div className="h-screen w-screen max-w-md mx-auto bg-obsidian text-white flex flex-col font-sans overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative bg-obsidian">
        {/* Top Trim Background */}
        <div className="absolute top-0 inset-x-0 h-96 bg-linear-to-b from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full overflow-y-auto no-scrollbar"
            >
              <Dashboard />
            </motion.div>
          )}
          {currentView === 'workspace' && (
            <motion.div 
              key="workspace"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="h-full"
            >
              <Workspace />
            </motion.div>
          )}
          {currentView === 'market' && (
            <motion.div 
              key="market"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full"
            >
              <Marketplace />
            </motion.div>
          )}
          {currentView === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="h-full"
            >
              <Profile />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-6 inset-x-6 h-20 bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[36px] flex items-center justify-around px-4 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <button 
          onClick={() => setCurrentView('home')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            currentView === 'home' ? "text-indigo-400" : "text-white/20 hover:text-white/40"
          )}
        >
          <Home className="w-6 h-6" />
          <span className="text-[8px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setCurrentView('workspace')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            currentView === 'workspace' ? "text-indigo-400" : "text-white/20 hover:text-white/40"
          )}
        >
          <Box className="w-6 h-6" />
          <span className="text-[8px] font-bold uppercase tracking-widest">Design</span>
        </button>
        <button 
          onClick={() => setCurrentView('market')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            currentView === 'market' ? "text-indigo-400" : "text-white/20 hover:text-white/40"
          )}
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[8px] font-bold uppercase tracking-widest">Market</span>
        </button>
        <button 
          onClick={() => setCurrentView('profile')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            currentView === 'profile' ? "text-indigo-400" : "text-white/20 hover:text-white/40"
          )}
        >
          <User className="w-6 h-6" />
          <span className="text-[8px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </nav>
    </div>
  );
}
