import React, { useState } from 'react';
import { GameEntry, GameGenre, Studio } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { PlusCircle } from 'lucide-react';
import { db } from '../services/storageService';

interface GameFormProps {
  onGameAdded: () => void;
}

export const GameForm: React.FC<GameFormProps> = ({ onGameAdded }) => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState<GameGenre>(GameGenre.ACTION);
  const [releaseDate, setReleaseDate] = useState('');
  const [studioName, setStudioName] = useState('');
  const [foundedYear, setFoundedYear] = useState<string>('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !studioName) return;

    const newStudio: Studio = {
      name: studioName,
      foundedYear: parseInt(foundedYear) || new Date().getFullYear(),
    };

    const newGame: GameEntry = {
      id: crypto.randomUUID(),
      title,
      genre,
      releaseDate,
      description,
      studio: newStudio,
      imageUrl: `https://picsum.photos/400/225?random=${Math.floor(Math.random() * 1000)}` // Placeholder image
    };

    // Save to "Database"
    db.addGame(newGame);
    onGameAdded();
    
    // Reset form
    setTitle('');
    setDescription('');
    alert('Hra byla úspěšně přidána do archivu!');
  };

  return (
    <div className="bg-vision-card border border-[#2a2a2a] rounded-2xl p-6 shadow-xl relative overflow-hidden">
      {/* Decorative gradient blur - Green now */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-vision-green blur-[120px] opacity-10 pointer-events-none"></div>

      <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2 border-b border-[#333] pb-4">
        <PlusCircle className="text-vision-green" size={20} />
        Přidat do archivu
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="Název hry" 
            placeholder="např. Mafia: The City of Lost Heaven" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          
          <div className="flex flex-col gap-1.5 mb-4">
            <label className="text-xs uppercase tracking-wider text-vision-muted font-bold ml-1">
              Žánr
            </label>
            <select 
              value={genre}
              onChange={(e) => setGenre(e.target.value as GameGenre)}
              className="bg-[#222] border border-[#333] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-vision-green transition-all duration-300 appearance-none"
            >
              {Object.values(GameGenre).map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <Input 
          label="Datum vydání" 
          type="date" 
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          required
        />

        <div className="my-6 border-t border-[#333] pt-4 bg-[#111] -mx-6 px-6 py-4">
          <h3 className="text-xs text-vision-green font-bold uppercase mb-4 tracking-widest">Informace o studiu</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Vývojář / Studio" 
              placeholder="např. Illusion Softworks" 
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              required
            />
            <Input 
              label="Založeno" 
              type="number" 
              placeholder="1997" 
              value={foundedYear}
              onChange={(e) => setFoundedYear(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-end mb-1">
            <label className="text-xs uppercase tracking-wider text-vision-muted font-bold ml-1">
              Krátký popis
            </label>
          </div>
          <textarea 
            className="w-full bg-[#222] border border-[#333] text-white rounded-lg px-4 py-3 h-32 focus:outline-none focus:border-vision-green transition-all duration-300 resize-none placeholder-gray-600 text-sm"
            placeholder="O čem hra je..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit">
            Uložit hru
          </Button>
        </div>
      </form>
    </div>
  );
};