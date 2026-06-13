import type {GameMode, GameProfile, GameQuestion, GameTrack, LeaderboardEntry, Rank, TimeMode} from './types';

export const gameTracks: GameTrack[] = [
  'Frontend',
  'Backend',
  'Game Dev',
  'UI/UX',
  'Mobile',
  'Cyber Security'
];

export const gameTrackCards = [
  {
    index: '01',
    name: 'Frontend',
    href: '/game?track=frontend',
    variant: 'variant-1',
    eyebrow: 'Track 01',
    previewTitle: 'Frontend',
    previewDescription: 'Build interfaces, components, state flows, and production-ready UI behavior.',
    images: ['/work/work_1_1.jpg', '/work/work_1_2.jpg', '/work/work_1_3.jpg']
  },
  {
    index: '02',
    name: 'Backend',
    href: '/game?track=backend',
    variant: 'variant-2',
    eyebrow: 'Track 02',
    previewTitle: 'Backend',
    previewDescription: 'Work through APIs, databases, architecture, auth, and service reliability.',
    images: ['/work/work_2_1.jpg', '/work/work_2_2.jpg', '/work/work_2_3.jpg']
  },
  {
    index: '03',
    name: 'Game Dev',
    href: '/game?track=game-dev',
    variant: 'variant-2',
    eyebrow: 'Track 03',
    previewTitle: 'Game Dev',
    previewDescription: 'Solve mechanics, rendering, loops, optimization, and gameplay systems.',
    images: ['/work/work_3_1.jpg', '/work/work_3_2.jpg', '/work/work_3_3.jpg']
  },
  {
    index: '04',
    name: 'UI / UX',
    href: '/game?track=ui-ux',
    variant: 'variant-3',
    eyebrow: 'Track 04',
    previewTitle: 'UI / UX',
    previewDescription: 'Focus on interaction patterns, flows, usability, and visual product decisions.',
    images: ['/work/work_4_1.jpg', '/work/work_4_2.jpg', '/work/work_4_3.jpg']
  },
  {
    index: '05',
    name: 'Mobile',
    href: '/game?track=mobile',
    variant: 'variant-1',
    eyebrow: 'Track 05',
    previewTitle: 'Mobile',
    previewDescription: 'Practice app architecture, native constraints, performance, and responsive touch flows.',
    images: ['/work/work_5_1.jpg', '/work/work_5_2.jpg', '/work/work_5_3.jpg']
  },
  {
    index: '06',
    name: 'Cyber Security',
    href: '/game?track=cyber-security',
    variant: 'variant-2',
    eyebrow: 'Track 06',
    previewTitle: 'Cyber Security',
    previewDescription: 'Train on threats, hardening, incident response, and secure engineering basics.',
    images: ['/work/work_6_1.jpg', '/work/work_6_2.jpg', '/work/work_6_3.jpg']
  }
];

export const gameModes: Array<{mode: GameMode; reward: string}> = [
  {mode: 'Normal', reward: 'XP only'},
  {mode: 'Ranked', reward: 'XP + RP'}
];

export const timeModes: TimeMode[] = [3, 5, 10, 15];

export const ranks: Rank[] = [
  'Noobie',
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Diamond',
  'Master',
  'Grandmaster',
  'Cosmic',
  'Beyond Cosmic'
];

export const gameProfile: GameProfile = {
  rank: 'Silver',
  xp: 8420,
  rp: 1180,
  wins: 37,
  accuracy: 78
};

export const leaderboards: LeaderboardEntry[] = [
  {rank: 1, name: 'Mariam A.', track: 'Frontend', xp: 42100, rp: 3200, timeMode: 3},
  {rank: 2, name: 'Youssef H.', track: 'Backend', xp: 39800, rp: 3010, timeMode: 5},
  {rank: 3, name: 'Nour S.', track: 'Cyber Security', xp: 35120, rp: 2840, timeMode: 10},
  {rank: 4, name: 'Omar K.', track: 'Game Dev', xp: 31880, rp: 2510, timeMode: 15}
];

export const gameQuestions: GameQuestion[] = [
  {
    id: 'frontend-accessible-button',
    track: 'Frontend',
    prompt: 'Which button pattern is safest for a real clickable action in a React interface?',
    options: ['A styled div with onClick', 'A semantic button with type and visible focus state', 'A span with role text', 'An anchor without href'],
    answerIndex: 1,
    explanation: 'A real button gives keyboard support, semantics, focus, and form behavior by default.',
    difficulty: 'Warmup',
    xp: 90
  },
  {
    id: 'frontend-state-source',
    track: 'Frontend',
    prompt: 'A filter changes the visible course cards. Where should the selected filter usually live?',
    options: ['In CSS variables only', 'In component state or URL state', 'In localStorage only', 'Inside every card object'],
    answerIndex: 1,
    explanation: 'UI state or URL state keeps rendering predictable and shareable without duplicating data.',
    difficulty: 'Core',
    xp: 130
  },
  {
    id: 'backend-idempotency',
    track: 'Backend',
    prompt: 'Which API behavior helps prevent duplicate purchases or submissions after a retry?',
    options: ['Longer JSON keys', 'Idempotency keys', 'Random status codes', 'Client-only validation'],
    answerIndex: 1,
    explanation: 'Idempotency keys let the server recognize a repeated request and return the same result.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'backend-auth-boundary',
    track: 'Backend',
    prompt: 'Where should permission checks for a protected resource be enforced?',
    options: ['Only in the button visibility', 'Only in browser routing', 'On the server/API boundary', 'In a README'],
    answerIndex: 2,
    explanation: 'The server must enforce authorization because client UI can be bypassed.',
    difficulty: 'Boss',
    xp: 180
  },
  {
    id: 'gamedev-loop',
    track: 'Game Dev',
    prompt: 'What belongs in the core game loop?',
    options: ['Update input/state, simulate, render', 'Install dependencies every frame', 'Reload assets every frame', 'Change monitor refresh rate'],
    answerIndex: 0,
    explanation: 'A game loop repeatedly updates state, simulates rules, and renders the result.',
    difficulty: 'Warmup',
    xp: 100
  },
  {
    id: 'gamedev-delta-time',
    track: 'Game Dev',
    prompt: 'Why do many games multiply movement by delta time?',
    options: ['To make sprites bigger', 'To keep motion consistent across frame rates', 'To disable collision', 'To make audio louder'],
    answerIndex: 1,
    explanation: 'Delta time normalizes movement so faster or slower machines do not change gameplay speed.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'uiux-error-copy',
    track: 'UI/UX',
    prompt: 'What makes an error state most useful?',
    options: ['Only red color', 'A clear cause and next action', 'A hidden icon', 'A random animation'],
    answerIndex: 1,
    explanation: 'Good error states explain what happened and how the user can recover.',
    difficulty: 'Warmup',
    xp: 90
  },
  {
    id: 'uiux-mobile-target',
    track: 'UI/UX',
    prompt: 'On mobile, what improves tap accuracy the most?',
    options: ['Tiny labels', 'Large enough touch targets and spacing', 'Negative letter spacing', 'Invisible controls'],
    answerIndex: 1,
    explanation: 'Touch targets need enough size and spacing to prevent accidental taps.',
    difficulty: 'Core',
    xp: 130
  },
  {
    id: 'mobile-offline',
    track: 'Mobile',
    prompt: 'A learning app should still show saved lessons without internet. What pattern helps?',
    options: ['Offline cache with sync states', 'Bigger splash screen', 'More gradients', 'Forcing app restart'],
    answerIndex: 0,
    explanation: 'Offline cache plus clear sync states keeps mobile workflows usable during network drops.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'mobile-performance',
    track: 'Mobile',
    prompt: 'Which choice usually improves list performance in a mobile app?',
    options: ['Render every item forever', 'Virtualized lists and stable item keys', 'Huge images without compression', 'Nested scroll views everywhere'],
    answerIndex: 1,
    explanation: 'Virtualization limits rendered work, and stable keys prevent unnecessary remounting.',
    difficulty: 'Boss',
    xp: 170
  },
  {
    id: 'cyber-xss',
    track: 'Cyber Security',
    prompt: 'What is a common defense against stored XSS?',
    options: ['Trust all user HTML', 'Output escaping and sanitization', 'Disable HTTPS', 'Use shorter passwords'],
    answerIndex: 1,
    explanation: 'Escaping output and sanitizing unsafe HTML reduces script injection risk.',
    difficulty: 'Core',
    xp: 150
  },
  {
    id: 'cyber-least-privilege',
    track: 'Cyber Security',
    prompt: 'What does least privilege mean?',
    options: ['Everyone is admin', 'Give only the access needed for the task', 'Hide all logs', 'Use one shared password'],
    answerIndex: 1,
    explanation: 'Least privilege limits damage if an account or service is compromised.',
    difficulty: 'Warmup',
    xp: 100
  }
];
