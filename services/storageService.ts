import { GameEntry, GameGenre } from '../types';

// This simulates a database connection. 
// In a real hosting scenario (e.g., Supabase/Firebase), you would replace these functions.

const STORAGE_KEY = 'visiongame_db_v1';

// Seed data
const INITIAL_DATA: GameEntry[] = [
  {
    id: '1',
    title: 'Original War',
    genre: GameGenre.STRATEGY,
    releaseDate: '2001-06-15',
    description: 'Kultovní česká strategie kombinující prvky RTS a RPG, kde se američtí vojáci vrací do minulosti těžit siberit.',
    studio: { name: 'Altar Interactive', foundedYear: 1997 },
    imageUrl: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2716/54T8M8Q3r2t7Q7v1.png'
  },
  {
    id: '2',
    title: 'Machinarium',
    genre: GameGenre.ADVENTURE,
    releaseDate: '2009-10-16',
    description: 'Oceněná adventura od Amanita Design o malém robotovi Josefovi, který se snaží zachránit svou robotí přítelkyni.',
    studio: { name: 'Amanita Design', foundedYear: 2003 },
    imageUrl: 'https://upload.wikimedia.org/wikipedia/en/9/96/Machinarium_box_art.jpg'
  }
];

export const db = {
  getGames: (): GameEntry[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Initialize with seed data if empty
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
        return INITIAL_DATA;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error("Database error:", e);
      return [];
    }
  },

  addGame: (game: GameEntry): boolean => {
    try {
      const currentGames = db.getGames();
      const updatedGames = [game, ...currentGames];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedGames));
      return true;
    } catch (e) {
      console.error("Database write error:", e);
      return false;
    }
  }
};