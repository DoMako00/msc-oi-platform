import type {
  AiTool,
  ArenaChallenge,
  Course,
  CourseTrack,
  CoursesHubData,
  FeedRail,
  LearnerProfile,
  LearningRoom,
  StudentProject,
  TrackEcosystem
} from './types';

const chapters = (prefix: string) => [
  {
    id: `${prefix}-foundation`,
    title: 'Foundation Sprint',
    lectures: [
      {id: `${prefix}-intro`, title: 'Concept Briefing', type: 'video' as const, durationMinutes: 14, completed: true},
      {id: `${prefix}-lab`, title: 'Guided Lab', type: 'article' as const, durationMinutes: 22},
      {id: `${prefix}-quiz`, title: 'Checkpoint Quiz', type: 'quiz' as const, durationMinutes: 9}
    ]
  },
  {
    id: `${prefix}-build`,
    title: 'Build Session',
    lectures: [
      {id: `${prefix}-project`, title: 'Project Walkthrough', type: 'video' as const, durationMinutes: 26},
      {id: `${prefix}-review`, title: 'Review and Refactor', type: 'article' as const, durationMinutes: 18}
    ]
  }
];

export const courses: Course[] = [
  {
    id: 'course-frontend-foundations',
    slug: 'frontend-foundations',
    title: 'Frontend Foundations',
    description: 'HTML, CSS, JavaScript, accessibility, and component thinking for new club members.',
    level: 'Beginner',
    track: 'Frontend',
    category: 'Core Path',
    tags: ['HTML', 'CSS', 'JavaScript', 'Accessibility'],
    durationMinutes: 240,
    instructor: 'Eng. Mariam Adel',
    enrolledCount: 1840,
    rating: 4.8,
    progress: 62,
    saved: true,
    releaseStatus: ['continue', 'popular'],
    trendingScore: 88,
    communityScore: 91,
    difficulty: 'Starter',
    image: '/featured-work/work-1.jpg',
    outcomes: ['Build semantic pages', 'Ship responsive layouts', 'Read browser devtools'],
    roomIds: ['frontend-live-chat', 'pair-ui-builders'],
    projectIds: ['showcase-grid'],
    challengeIds: ['css-battle-grid'],
    chapters: chapters('frontend-foundations')
  },
  {
    id: 'course-react-next-systems',
    slug: 'react-next-systems',
    title: 'React and Next.js Systems',
    description: 'Component architecture, routing, server/client boundaries, state, and production UI patterns.',
    level: 'Intermediate',
    track: 'Frontend',
    category: 'Professional Path',
    tags: ['React', 'Next.js', 'TypeScript', 'Architecture'],
    durationMinutes: 420,
    instructor: 'Omar Hany',
    enrolledCount: 1320,
    rating: 4.9,
    progress: 28,
    saved: false,
    releaseStatus: ['recommended', 'trending', 'career'],
    trendingScore: 96,
    communityScore: 89,
    difficulty: 'Core',
    image: '/featured-work/work-2.jpg',
    outcomes: ['Model app routes', 'Design reusable components', 'Optimize rendering boundaries'],
    roomIds: ['frontend-live-chat', 'mentor-react-room'],
    projectIds: ['club-dashboard'],
    challengeIds: ['js-state-machine'],
    chapters: chapters('react-next-systems')
  },
  {
    id: 'course-motion-three-ui',
    slug: 'motion-three-ui',
    title: 'Motion, Three.js, and Game UI',
    description: 'Interaction motion, 3D scenes, UI animation, and game-inspired interface systems.',
    level: 'Advanced',
    track: 'Frontend',
    category: 'Creative Engineering',
    tags: ['Motion', 'Three.js', 'Game UI', 'Performance'],
    durationMinutes: 300,
    instructor: 'Nour Samir',
    enrolledCount: 740,
    rating: 4.7,
    progress: 0,
    saved: true,
    releaseStatus: ['recommended', 'new', 'community'],
    trendingScore: 82,
    communityScore: 95,
    difficulty: 'Pro',
    image: '/featured-work/work-3.jpg',
    outcomes: ['Animate interfaces', 'Compose 3D UI moments', 'Profile motion performance'],
    roomIds: ['whiteboard-motion'],
    projectIds: ['arena-scoreboard'],
    challengeIds: ['ui-recreation-arena'],
    chapters: chapters('motion-three-ui')
  },
  {
    id: 'course-backend-apis',
    slug: 'backend-apis',
    title: 'Backend APIs',
    description: 'REST fundamentals, API contracts, authentication boundaries, and database-ready patterns.',
    level: 'Intermediate',
    track: 'Backend',
    category: 'Core Path',
    tags: ['Node', 'Express', 'REST', 'Auth'],
    durationMinutes: 360,
    instructor: 'Youssef Hassan',
    enrolledCount: 1180,
    rating: 4.8,
    progress: 34,
    saved: false,
    releaseStatus: ['continue', 'popular', 'career'],
    trendingScore: 86,
    communityScore: 83,
    difficulty: 'Core',
    image: '/featured-work/work-4.jpg',
    outcomes: ['Design resources', 'Handle auth boundaries', 'Document API contracts'],
    roomIds: ['backend-study-group'],
    projectIds: ['api-speedrun-kit'],
    challengeIds: ['api-speedrun-cache'],
    chapters: chapters('backend-apis')
  },
  {
    id: 'course-database-scaling',
    slug: 'database-scaling',
    title: 'Databases, Queues, and Scaling',
    description: 'SQL and Mongo modeling, caching, background queues, and service scaling decisions.',
    level: 'Advanced',
    track: 'Backend',
    category: 'Systems Path',
    tags: ['SQL', 'Mongo', 'Caching', 'Queues'],
    durationMinutes: 390,
    instructor: 'Nada Fathy',
    enrolledCount: 690,
    rating: 4.6,
    progress: 0,
    saved: false,
    releaseStatus: ['recommended', 'new'],
    trendingScore: 78,
    communityScore: 76,
    difficulty: 'Pro',
    image: '/featured-work/work-5.jpg',
    outcomes: ['Model relational data', 'Use caching responsibly', 'Design queue workflows'],
    roomIds: ['backend-study-group'],
    projectIds: ['queue-monitor'],
    challengeIds: ['api-speedrun-cache'],
    chapters: chapters('database-scaling')
  },
  {
    id: 'course-uiux-product-systems',
    slug: 'uiux-product-systems',
    title: 'UI/UX Product Systems',
    description: 'Research, wireframing, Figma systems, accessibility, motion, and product interaction decisions.',
    level: 'Beginner',
    track: 'UI/UX',
    category: 'Design Path',
    tags: ['Research', 'Figma', 'Design Systems', 'Accessibility'],
    durationMinutes: 330,
    instructor: 'Salma Reda',
    enrolledCount: 1015,
    rating: 4.9,
    progress: 0,
    saved: true,
    releaseStatus: ['recommended', 'popular', 'community'],
    trendingScore: 90,
    communityScore: 94,
    difficulty: 'Starter',
    image: '/featured-work/work-6.jpg',
    outcomes: ['Run research sessions', 'Build Figma libraries', 'Review accessibility basics'],
    roomIds: ['uiux-critique-room', 'whiteboard-motion'],
    projectIds: ['mobile-onboarding'],
    challengeIds: ['ui-recreation-arena'],
    chapters: chapters('uiux-product-systems')
  },
  {
    id: 'course-cyber-security-starter',
    slug: 'cyber-security-starter',
    title: 'Cyber Security Starter',
    description: 'Threat modeling, web vulnerabilities, safe practice labs, and security-first thinking.',
    level: 'Beginner',
    track: 'Cybersecurity',
    category: 'Security Path',
    tags: ['Networking', 'OWASP', 'Web Security', 'CTF'],
    durationMinutes: 280,
    instructor: 'Karim Mohsen',
    enrolledCount: 930,
    rating: 4.7,
    progress: 12,
    saved: false,
    releaseStatus: ['continue', 'trending', 'boost'],
    trendingScore: 93,
    communityScore: 87,
    difficulty: 'Starter',
    image: '/showreel/showreel-frame-1.jpg',
    outcomes: ['Map common threats', 'Practice OWASP labs', 'Read CTF prompts safely'],
    roomIds: ['ctf-lab-room'],
    projectIds: ['secure-login-review'],
    challengeIds: ['security-ctf-auth'],
    chapters: chapters('cyber-security-starter')
  },
  {
    id: 'course-gameplay-systems',
    slug: 'gameplay-systems',
    title: 'Gameplay Systems and Multiplayer',
    description: 'Game design loops, physics, Unity/Godot workflows, multiplayer state, and game jam delivery.',
    level: 'Intermediate',
    track: 'Game Development',
    category: 'Game Path',
    tags: ['Unity', 'Godot', 'Physics', 'Multiplayer'],
    durationMinutes: 450,
    instructor: 'Omar Khaled',
    enrolledCount: 805,
    rating: 4.8,
    progress: 0,
    saved: false,
    releaseStatus: ['trending', 'community', 'career'],
    trendingScore: 91,
    communityScore: 92,
    difficulty: 'Core',
    image: '/showreel/showreel-frame-2.jpg',
    outcomes: ['Prototype game loops', 'Model physics interactions', 'Plan multiplayer state'],
    roomIds: ['game-jam-room'],
    projectIds: ['multiplayer-lobby'],
    challengeIds: ['game-jam-weekend'],
    chapters: chapters('gameplay-systems')
  },
  {
    id: 'course-fast-web-security',
    slug: 'fast-web-security',
    title: 'Web Security in 12 Minutes',
    description: 'A fast skill boost for frontend and backend students covering XSS, tokens, and secure defaults.',
    level: 'Beginner',
    track: 'Cybersecurity',
    category: 'Fast Skill Boost',
    tags: ['Web Security', 'XSS', 'Auth', 'Frontend'],
    durationMinutes: 12,
    instructor: 'Karim Mohsen',
    enrolledCount: 2210,
    rating: 4.6,
    progress: 0,
    saved: false,
    releaseStatus: ['boost', 'recommended', 'popular'],
    trendingScore: 84,
    communityScore: 88,
    difficulty: 'Starter',
    image: '/showreel/showreel-frame-3.jpg',
    outcomes: ['Spot XSS risk', 'Protect auth tokens', 'Use safer defaults'],
    roomIds: ['ctf-lab-room'],
    projectIds: ['secure-login-review'],
    challengeIds: ['security-ctf-auth'],
    chapters: chapters('fast-web-security')
  },
  {
    id: 'course-figma-to-code',
    slug: 'figma-to-code',
    title: 'Figma to Code Collaboration',
    description: 'Bridge product design and frontend implementation with tokens, components, specs, and reviews.',
    level: 'Intermediate',
    track: 'UI/UX',
    category: 'Collaboration Path',
    tags: ['Figma', 'Frontend', 'Design Systems', 'Handoff'],
    durationMinutes: 210,
    instructor: 'Salma Reda',
    enrolledCount: 860,
    rating: 4.8,
    progress: 0,
    saved: false,
    releaseStatus: ['new', 'career', 'community'],
    trendingScore: 79,
    communityScore: 90,
    difficulty: 'Core',
    image: '/showreel/showreel-frame-4.jpg',
    outcomes: ['Create design specs', 'Map tokens to code', 'Review implementation quality'],
    roomIds: ['uiux-critique-room', 'pair-ui-builders'],
    projectIds: ['mobile-onboarding'],
    challengeIds: ['ui-recreation-arena'],
    chapters: chapters('figma-to-code')
  }
];

export const learnerProfile: LearnerProfile = {
  id: 'learner-demo',
  name: 'MSC OI learner',
  primaryTrack: 'Frontend',
  interests: ['React', 'Next.js', 'TypeScript', 'Motion', 'Design Systems'],
  adjacentInterests: ['Web Security', 'Game UI', 'UI/UX', 'Performance'],
  savedCourseIds: ['course-frontend-foundations', 'course-motion-three-ui', 'course-uiux-product-systems'],
  completedCourseIds: []
};

const adjacentByTrack: Record<CourseTrack, string[]> = {
  Frontend: ['UI/UX', 'Cybersecurity', 'Game Development'],
  Backend: ['Cybersecurity', 'Frontend'],
  'UI/UX': ['Frontend', 'Game Development'],
  Cybersecurity: ['Backend', 'Frontend'],
  'Game Development': ['Frontend', 'UI/UX']
};

const byUnique = (items: Course[]) => Array.from(new Map(items.map((item) => [item.id, item])).values());
const byStatus = (status: string) => courses.filter((course) => course.releaseStatus?.includes(status as never));
const byScore = (key: 'trendingScore' | 'communityScore') => [...courses].sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0));
const fillRail = (items: Course[], fallback = byScore('communityScore'), count = 8) =>
  byUnique([...items, ...fallback]).slice(0, count);

export function getPersonalizedRails(profile = learnerProfile): FeedRail[] {
  const relevant = courses.filter((course) => {
    const tags = course.tags ?? [];
    return course.track === profile.primaryTrack || tags.some((tag) => profile.interests.includes(tag));
  });
  const adjacent = courses.filter((course) => adjacentByTrack[profile.primaryTrack].includes(course.track as CourseTrack));
  const exploration = courses.filter((course) => !relevant.includes(course) && !adjacent.includes(course));
  const recommended = byUnique([
    ...relevant.slice(0, 5),
    ...adjacent.slice(0, 2),
    ...exploration.slice(0, 1)
  ]);

  return [
    {id: 'continue', title: 'Continue Learning', subtitle: 'Pick up exactly where your MSC OI progress left off.', courses: byStatus('continue')},
    {id: 'recommended', title: 'Recommended For You', subtitle: '70% relevant, 20% adjacent, 10% exploration based on your profile.', courses: recommended},
    {id: 'trending', title: 'Trending Now', subtitle: 'Courses with high activity across MSC OI this week.', courses: byScore('trendingScore').slice(0, 8)},
    {id: 'new', title: 'New This Week', subtitle: 'Fresh lessons, labs, and career modules added to the platform.', courses: byStatus('new')},
    {id: 'popular', title: 'Popular in MSC OI', subtitle: 'High enrollment and high completion momentum.', courses: fillRail(byStatus('popular'), byScore('trendingScore'))},
    {id: 'boosts', title: 'Fast Skill Boosts', subtitle: 'Short lessons under 15 minutes for quick wins.', courses: fillRail(courses.filter((course) => (course.durationMinutes ?? 0) < 15 || course.releaseStatus?.includes('boost')), courses.filter((course) => (course.durationMinutes ?? 0) <= 300))},
    {id: 'career', title: 'Career Paths', subtitle: 'Professional learning arcs for internships, showcases, and team projects.', courses: fillRail(byStatus('career'), byScore('communityScore'))},
    {id: 'community', title: 'Community Picks', subtitle: 'Chosen by rooms, mentors, project reviewers, and active squads.', courses: byScore('communityScore').slice(0, 8)}
  ];
}

export const trackEcosystems: TrackEcosystem[] = [
  {
    id: 'frontend',
    track: 'Frontend',
    tagline: 'From HTML foundations to production React, animation, performance, testing, and deployment.',
    badges: ['Component Architect', 'Performance Scout', 'Motion Builder'],
    projects: ['Showcase Grid', 'Club Dashboard', 'Arena Scoreboard'],
    mentors: [{name: 'Eng. Mariam Adel', focus: 'React systems', recommendation: 'Finish React and Next.js Systems before Motion.'}],
    nodes: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'State', 'Animations', 'Performance', 'Testing', 'Deployment'].map((skill, index) => ({
      id: `frontend-${skill.toLowerCase().replaceAll(' ', '-')}`,
      title: skill,
      skill,
      xp: 120 + index * 35,
      status: index < 3 ? 'completed' : index === 3 ? 'active' : 'locked'
    }))
  },
  {
    id: 'backend',
    track: 'Backend',
    tagline: 'Design reliable services with Node, Express, databases, auth, caching, queues, and scaling.',
    badges: ['API Builder', 'Cache Tactician', 'Service Designer'],
    projects: ['API Speedrun Kit', 'Queue Monitor', 'Auth Boundary Review'],
    mentors: [{name: 'Youssef Hassan', focus: 'API architecture', recommendation: 'Pair API design with web security basics.'}],
    nodes: ['Node', 'Express', 'Mongo', 'SQL', 'Auth', 'Caching', 'Queues', 'Scaling', 'Microservices'].map((skill, index) => ({
      id: `backend-${skill.toLowerCase()}`,
      title: skill,
      skill,
      xp: 140 + index * 40,
      status: index < 2 ? 'completed' : index === 2 ? 'active' : 'locked'
    }))
  },
  {
    id: 'uiux',
    track: 'UI/UX',
    tagline: 'Research, wireframe, prototype, systemize, and test product experiences.',
    badges: ['Research Mapper', 'Figma Systems', 'Accessibility Reviewer'],
    projects: ['Mobile Onboarding', 'Learning Room Redesign', 'Design Token Audit'],
    mentors: [{name: 'Salma Reda', focus: 'Design systems', recommendation: 'Use Figma to Code after UI/UX Product Systems.'}],
    nodes: ['Research', 'Wireframing', 'Figma', 'Systems', 'Accessibility', 'Motion', 'Interaction'].map((skill, index) => ({
      id: `uiux-${skill.toLowerCase()}`,
      title: skill,
      skill,
      xp: 110 + index * 30,
      status: index < 2 ? 'completed' : index === 2 ? 'active' : 'locked'
    }))
  },
  {
    id: 'cybersecurity',
    track: 'Cybersecurity',
    tagline: 'Learn networks, OWASP, web security, ethical hacking workflows, and CTF lab thinking.',
    badges: ['OWASP Starter', 'CTF Analyst', 'Secure Builder'],
    projects: ['Secure Login Review', 'Threat Model Board', 'CTF Notes Hub'],
    mentors: [{name: 'Karim Mohsen', focus: 'Web security', recommendation: 'Take Web Security in 12 Minutes before API auth work.'}],
    nodes: ['Networking', 'OWASP', 'Web Security', 'Ethical Hacking', 'CTF Labs'].map((skill, index) => ({
      id: `cyber-${skill.toLowerCase().replaceAll(' ', '-')}`,
      title: skill,
      skill,
      xp: 150 + index * 45,
      status: index === 0 ? 'completed' : index === 1 ? 'active' : 'locked'
    }))
  },
  {
    id: 'game-development',
    track: 'Game Development',
    tagline: 'Prototype loops, physics, multiplayer, gameplay systems, and game jam delivery.',
    badges: ['Loop Designer', 'Physics Builder', 'Jam Captain'],
    projects: ['Multiplayer Lobby', 'Physics Puzzle', 'Mini Jam Build'],
    mentors: [{name: 'Omar Khaled', focus: 'Gameplay systems', recommendation: 'Connect Game UI lessons with frontend motion.'}],
    nodes: ['Unity', 'Unreal', 'Godot', 'Game Design', 'Physics', 'Multiplayer'].map((skill, index) => ({
      id: `game-${skill.toLowerCase().replaceAll(' ', '-')}`,
      title: skill,
      skill,
      xp: 130 + index * 50,
      status: index < 2 ? 'completed' : index === 2 ? 'active' : 'locked'
    }))
  }
];

export const arenaChallenges: ArenaChallenge[] = [
  {id: 'css-battle-grid', title: 'CSS Battle: MSC Grid Sigil', type: 'CSS Battle', rank: 'Silver', reward: '280 XP + badge', timerMinutes: 15, participants: 216},
  {id: 'js-state-machine', title: 'JS Challenge: State Machine Sprint', type: 'JS Challenge', rank: 'Gold', reward: '420 XP + RP', timerMinutes: 25, participants: 148},
  {id: 'ui-recreation-arena', title: 'UI Recreation: Dashboard Card', type: 'UI Recreation', rank: 'Platinum', reward: '520 XP + critique', timerMinutes: 45, participants: 96},
  {id: 'api-speedrun-cache', title: 'API Speedrun: Cache the Feed', type: 'API Speedrun', rank: 'Diamond', reward: '650 XP + RP', timerMinutes: 35, participants: 74},
  {id: 'security-ctf-auth', title: 'Security CTF: Auth Token Trail', type: 'Security CTF', rank: 'Legend', reward: '900 XP + CTF badge', timerMinutes: 40, participants: 58},
  {id: 'game-jam-weekend', title: 'Game Jam: One Button Arena', type: 'Game Jam', rank: 'Gold', reward: 'Team showcase', timerMinutes: 120, participants: 132}
];

export const learningRooms: LearningRoom[] = [
  {id: 'frontend-live-chat', title: 'Frontend Live Chat', track: 'Frontend', mode: 'Live Chat', membersOnline: 48, nextEvent: 'Tonight 8:00 PM'},
  {id: 'mentor-react-room', title: 'React Mentor Room', track: 'Frontend', mode: 'Mentor Room', membersOnline: 16, nextEvent: 'Sunday review circle'},
  {id: 'pair-ui-builders', title: 'Pair Programming: UI Builders', track: 'Frontend', mode: 'Pair Programming', membersOnline: 22, nextEvent: 'Open pairs now'},
  {id: 'backend-study-group', title: 'Backend Study Group', track: 'Backend', mode: 'Study Group', membersOnline: 31, nextEvent: 'API lab tomorrow'},
  {id: 'uiux-critique-room', title: 'UI/UX Critique Room', track: 'UI/UX', mode: 'Discussion', membersOnline: 27, nextEvent: 'Showcase critique'},
  {id: 'whiteboard-motion', title: 'Motion Whiteboard', track: 'UI/UX', mode: 'Whiteboard', membersOnline: 12, nextEvent: 'Flow mapping'},
  {id: 'ctf-lab-room', title: 'CTF Lab Room', track: 'Cybersecurity', mode: 'Live Event', membersOnline: 39, nextEvent: 'CTF night Friday'},
  {id: 'game-jam-room', title: 'Game Jam Room', track: 'Game Development', mode: 'Study Group', membersOnline: 34, nextEvent: 'Weekend jam'}
];

export const studentProjects: StudentProject[] = [
  {id: 'showcase-grid', title: 'Student Showcase Grid', track: 'Frontend', status: 'Forkable', upvotes: 128, teammatesNeeded: ['Reviewer'], summary: 'Responsive student showcase starter with reusable cards and filters.'},
  {id: 'club-dashboard', title: 'MSC OI Club Dashboard', track: 'Frontend', status: 'Recruiting', upvotes: 204, teammatesNeeded: ['Frontend', 'UI/UX'], summary: 'Student progress dashboard with game profile and learning feeds.'},
  {id: 'api-speedrun-kit', title: 'API Speedrun Kit', track: 'Backend', status: 'Review', upvotes: 96, teammatesNeeded: ['Backend reviewer'], summary: 'Timed API challenge runner with scoring hooks.'},
  {id: 'queue-monitor', title: 'Queue Monitor', track: 'Backend', status: 'Showcase', upvotes: 77, teammatesNeeded: ['Docs'], summary: 'Simple queue dashboard for background jobs and retries.'},
  {id: 'mobile-onboarding', title: 'Learning App Onboarding', track: 'UI/UX', status: 'Review', upvotes: 141, teammatesNeeded: ['Prototype tester'], summary: 'Figma-to-code onboarding concept for new MSC OI learners.'},
  {id: 'secure-login-review', title: 'Secure Login Review', track: 'Cybersecurity', status: 'Forkable', upvotes: 119, teammatesNeeded: ['Security reviewer'], summary: 'Checklist and lab for reviewing auth flows safely.'},
  {id: 'multiplayer-lobby', title: 'Multiplayer Lobby Prototype', track: 'Game Development', status: 'Recruiting', upvotes: 88, teammatesNeeded: ['Game dev', 'UI engineer'], summary: 'Lobby, ready state, and matchmaking prototype.'},
  {id: 'arena-scoreboard', title: 'Arena Scoreboard', track: 'Frontend', status: 'Showcase', upvotes: 173, teammatesNeeded: ['Motion polish'], summary: 'Animated leaderboard for MSC OI Arena nights.'}
];

export const aiTools: AiTool[] = [
  {id: 'roadmap-generator', title: 'Roadmap Generator', description: 'Generate a track plan from current level, weekly time, and project goals.', action: 'Generate roadmap'},
  {id: 'smart-recs', title: 'Smart Recommendations', description: 'Explain why courses appear in your feed and what to take next.', action: 'Refresh feed'},
  {id: 'coding-helper', title: 'Coding Helper', description: 'Get guided hints for labs without skipping the learning step.', action: 'Open helper'},
  {id: 'quiz-generation', title: 'Quiz Generator', description: 'Create checkpoint quizzes from completed lessons and weak tags.', action: 'Create quiz'},
  {id: 'lesson-recap', title: 'Lesson Recap', description: 'Summarize the last lesson and extract practice tasks.', action: 'Recap lesson'},
  {id: 'stuck-detection', title: 'Stuck Detection', description: 'Detect repeated failed attempts and suggest mentor rooms or prerequisite lessons.', action: 'Diagnose block'}
];

export function getCoursesHubSeed(): CoursesHubData {
  return {
    profile: learnerProfile,
    rails: getPersonalizedRails(learnerProfile),
    tracks: trackEcosystems,
    arena: {
      season: 'Season 04: Build Under Pressure',
      streak: 9,
      xp: 8420,
      leaderboard: [
        {rank: 1, name: 'Mariam A.', score: 42100, badge: 'Legend'},
        {rank: 2, name: 'Youssef H.', score: 39800, badge: 'Diamond'},
        {rank: 3, name: 'Nour S.', score: 35120, badge: 'Platinum'},
        {rank: 4, name: 'Omar K.', score: 31880, badge: 'Gold'}
      ],
      challenges: arenaChallenges
    },
    rooms: learningRooms,
    projects: studentProjects,
    aiTools
  };
}
