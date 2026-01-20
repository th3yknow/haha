export enum GameGenre {
  ACTION = 'Akční',
  RPG = 'RPG',
  STRATEGY = 'Strategie',
  ADVENTURE = 'Adventura',
  SIMULATION = 'Simulace',
  SPORTS = 'Sportovní',
  HORROR = 'Horor',
  INDIE = 'Indie',
  MMO = 'MMO'
}

export interface Studio {
  name: string;
  foundedYear: number;
  website?: string;
}

export interface GameEntry {
  id: string;
  title: string;
  genre: GameGenre;
  releaseDate: string; // YYYY-MM-DD
  description: string;
  studio: Studio;
  imageUrl?: string;
}