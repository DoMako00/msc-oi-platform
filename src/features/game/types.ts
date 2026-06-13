export type GameTrack =
  | 'Frontend'
  | 'Backend'
  | 'Game Dev'
  | 'UI/UX'
  | 'Mobile'
  | 'Cyber Security';

export type GameMode = 'Normal' | 'Ranked';

export type TimeMode = 3 | 5 | 10 | 15;

export type Rank =
  | 'Noobie'
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond'
  | 'Master'
  | 'Grandmaster'
  | 'Cosmic'
  | 'Beyond Cosmic';

export type LeaderboardEntry = {
  rank: number;
  name: string;
  track: GameTrack;
  xp: number;
  rp: number;
  timeMode: TimeMode;
};

export type GameProfile = {
  rank: Rank;
  xp: number;
  rp: number;
  wins: number;
  accuracy: number;
};

export type GameQuestion = {
  id: string;
  track: GameTrack;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  difficulty: 'Warmup' | 'Core' | 'Boss';
  xp: number;
};
