import React from 'react';
import { GameEntry } from '../types';
import { Calendar, Building2, Gamepad2, ArrowRight } from 'lucide-react';

interface GameListProps {
  games: GameEntry[];
}

export const GameList: React.FC<GameListProps> = ({ games }) => {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 text-center text-vision-muted border border-dashed border-[#333] rounded-xl bg-[#0f0f0f]/50">
        <Gamepad2 size={48} className="mb-4 opacity-20" />
        <p>Zatím nebyly přidány žádné hry.</p>
        <p className="text-sm mt-2">Použijte formulář pro přidání prvního titulu.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {games.map((game) => (
        <div key={game.id} className="group bg-vision-card border border-[#222] rounded-2xl overflow-hidden hover:border-vision-green/30 transition-all duration-300 flex flex-col md:flex-row shadow-lg">
          {/* Image Section */}
          <div className="md:w-64 h-48 md:h-auto relative overflow-hidden flex-shrink-0">
            <img 
              src={game.imageUrl} 
              alt={game.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
              {game.genre}
            </div>
          </div>
          
          {/* Content Section */}
          <div className="p-6 flex flex-col flex-grow relative">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-vision-green transition-colors leading-tight mb-1">
                  {game.title}
                </h3>
                <p className="text-vision-muted text-xs font-semibold flex items-center gap-1.5 uppercase tracking-wide">
                  <Building2 size={12} className="text-vision-green" />
                  {game.studio.name}
                </p>
              </div>
              
              <span className="flex items-center gap-1 text-xs font-medium text-gray-400 bg-[#222] px-2 py-1 rounded-full border border-[#333]">
                <Calendar size={12} />
                {game.releaseDate}
              </span>
            </div>

            <p className="text-gray-400 text-sm mt-3 mb-5 line-clamp-2 leading-relaxed">
              {game.description || "Bez popisu..."}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-[#222] pt-4">
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 rounded text-[10px] bg-[#222] text-gray-500 border border-[#333]">PC</span>
                 <span className="px-2 py-0.5 rounded text-[10px] bg-[#222] text-gray-500 border border-[#333]">CZ</span>
              </div>
              
              <button className="text-xs font-bold text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Detail hry <ArrowRight size={14} className="text-vision-green" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};