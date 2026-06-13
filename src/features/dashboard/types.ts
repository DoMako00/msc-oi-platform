import type {Course} from '@/features/courses/types';
import type {GameProfile} from '@/features/game/types';

export type DashboardHighlight = {
  id: string;
  title: string;
  description: string;
};

export type DashboardSummary = {
  continueLearning: Course[];
  gameProfile: GameProfile;
  highlights: DashboardHighlight[];
};
