import {courses} from '@/features/courses/mock';
import {gameProfile} from '@/features/game/mock';
import type {DashboardSummary} from './types';

export const dashboardSummary: DashboardSummary = {
  continueLearning: courses.slice(0, 2),
  gameProfile,
  highlights: [
    {
      id: 'weekly-cup',
      title: 'Weekly Ranked Cup',
      description: 'Compete in 5-minute ranked challenges every Thursday.'
    },
    {
      id: 'frontend-sprint',
      title: 'Frontend Sprint',
      description: 'Finish the React Thinking chapter to unlock bonus XP.'
    }
  ]
};
