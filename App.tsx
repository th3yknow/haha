import React, { useState, useEffect } from 'react';
import { GameForm } from './components/GameForm';
import { GameList } from './components/GameList';
import { GameEntry } from './types';
import { db } from './services/storageService';
import { Gamepad2, Search, Menu, User } from 'lucide-react';

const App: React.FC = () => {
  const [games, setGames] = useState<GameEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'archive' | 'add'>('archive');

  // Load games from "Database" on mount
  useEffect(() => {
    refreshGames();
  }, []);

  const refreshGames = () => {
    setGames(db.getGames());
  };

  const handleGameAdded = () => {
    refreshGames();
    setActiveTab('archive'); // Switch back to list view after adding
  };

  return (
    <div className="min-h-screen bg-vision-dark text-vision-text pb-20 selection:bg-vision-green selection:text-black font-sans">
      {/* Header matching screenshot */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#222]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
             <div className="text-vision-green">
                <Gamepad2 size={28} strokeWidth={2.5} />
             </div>
             <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">VISIONGAME</h1>
                <span className="bg-vision-green text-black text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">Beta</span>
             </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#" className="text-white hover:text-vision-green transition-colors">Hry</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Studia</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Rozhovory</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Články</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Události</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Top 100</a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
             <div className="hidden md:flex items-center text-gray-400 hover:text-white cursor-pointer">
                <Search size={20} />
             </div>
             <div className="hidden md:flex items-center text-gray-400 hover:text-white cursor-pointer">
                <User size={20} />
             </div>
             <button className="lg:hidden text-white">
                <Menu size={24} />
             </button>
          </div>
        </div>
      </header>

      {/* Hero Section / Banner */}
      <div className="relative h-[400px] w-full bg-[#111] overflow-hidden mb-12 flex items-center border-b border-[#222]">
         <div className="absolute inset-0 opacity-40">
            <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
         </div>
         <div className="absolute inset-0 bg-gradient-to-t from-vision-dark via-vision-dark/80 to-transparent"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-vision-dark via-transparent to-transparent"></div>
         
         <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 max-w-2xl leading-tight">
              Archiv Československých <br/>
              Her a Vývojářů
            </h1>
            <div className="flex items-baseline gap-8 mb-8">
               <div>
                  <span className="text-4xl font-bold text-vision-green block">{games.length}</span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400">Her v archivu</span>
               </div>
               <div>
                  <span className="text-4xl font-bold text-gray-600 block">2448</span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500">Studií</span>
               </div>
            </div>

            {/* Search Bar matching screenshot */}
            <div className="max-w-xl relative group">
               <input 
                  type="text" 
                  placeholder="Hledat v archivu..." 
                  className="w-full h-14 pl-6 pr-32 rounded-full bg-white text-black font-medium placeholder-gray-500 focus:outline-none shadow-[0_0_30px_rgba(0,214,108,0.2)]"
               />
               <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-vision-green hover:bg-vision-greenHover text-black font-bold px-6 rounded-full transition-colors">
                  Hledat
               </button>
            </div>
         </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto px-6">
        
        {/* Toggle Controls */}
        <div className="flex flex-wrap items-center justify-between mb-8 pb-8 border-b border-[#222]">
           <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab('archive')}
                className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${activeTab === 'archive' ? 'bg-black border-white text-white' : 'bg-transparent border-[#333] text-gray-400 hover:border-gray-500'}`}
              >
                Právě vyšlo
              </button>
              <button className="px-6 py-2 rounded-full text-sm font-bold border border-[#333] text-gray-400 hover:border-gray-500 bg-transparent">
                Brzy vyjde
              </button>
              <button className="px-6 py-2 rounded-full text-sm font-bold border border-[#333] text-gray-400 hover:border-gray-500 bg-transparent">
                Nové v archivu
              </button>
           </div>
           
           <button 
             onClick={() => setActiveTab('add')}
             className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'add' ? 'bg-vision-green text-black' : 'text-vision-green border border-vision-green hover:bg-vision-green/10'}`}
           >
             <div className="w-2 h-2 rounded-full bg-current"></div>
             Přidat hru
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Conditional Rendering based on Tab */}
          {activeTab === 'add' ? (
             <div className="lg:col-span-8 lg:col-start-3 animate-in fade-in zoom-in duration-300">
                <GameForm onGameAdded={handleGameAdded} />
             </div>
          ) : (
             <div className="lg:col-span-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-white font-bold text-2xl mb-6">Nejnovější přírůstky</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                   <GameList games={games} />
                </div>
             </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;