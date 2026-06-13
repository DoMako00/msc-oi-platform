'use client';

import {useMemo, useRef, useState} from 'react';
import type {CSSProperties, ReactNode} from 'react';
import {useQuery} from '@tanstack/react-query';
import Button from '@/components/Button/Button';
import {getCoursesHub} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';
import type {
  AiTool,
  ArenaChallenge,
  Course,
  CourseLevel,
  CourseTrack,
  FeedRail,
  LearningRoom,
  StudentProject,
  TrackEcosystem
} from './types';
import './CoursesHub.css';

const trackOptions: CourseTrack[] = ['Frontend', 'Backend', 'UI/UX', 'Cybersecurity', 'Game Development'];
const levelOptions: CourseLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

const formatDuration = (minutes = 0) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
};

function RailViewport({
  label,
  children,
  className = ''
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const slide = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth * 0.92, 560),
      behavior: 'smooth'
    });
  };

  return (
    <div className="hub-slider">
      <div className="hub-slider__controls" aria-label={`${label} controls`}>
        <button aria-label={`Scroll ${label} left`} onClick={() => slide(-1)} type="button">
          Prev
        </button>
        <button aria-label={`Scroll ${label} right`} onClick={() => slide(1)} type="button">
          Next
        </button>
      </div>
      <div
        className={`hub-rail__scroll ${className}`}
        ref={railRef}
        tabIndex={0}
        aria-label={`${label} horizontal list`}
      >
        {children}
      </div>
    </div>
  );
}

function CourseCard({
  course,
  saved,
  onToggleSave,
  onPreview
}: {
  course: Course;
  saved: boolean;
  onToggleSave: (courseId: string) => void;
  onPreview: (course: Course) => void;
}) {
  return (
    <article className="course-card" style={{'--course-image': `url(${course.image})`} as CSSProperties}>
      <div className="course-card__media">
        <button
          aria-label={`${saved ? 'Remove saved course' : 'Save course'} ${course.title}`}
          className={`course-card__save ${saved ? 'is-saved' : ''}`}
          onClick={() => onToggleSave(course.id)}
          type="button"
        >
          {saved ? 'Saved' : 'Save'}
        </button>
        <button className="course-card__preview" onClick={() => onPreview(course)} type="button">
          Quick preview
        </button>
      </div>
      <div className="course-card__body">
        <div className="course-card__meta">
          <span>{course.track}</span>
          <span>{course.level}</span>
          <span>{course.difficulty}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-card__tags">
          {(course.tags ?? []).slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="course-card__stats">
          <span>{formatDuration(course.durationMinutes)}</span>
          <span>{course.instructor}</span>
          <span>{course.rating?.toFixed(1)} rating</span>
          <span>{course.enrolledCount?.toLocaleString()} enrolled</span>
        </div>
        <div className="course-card__progress" aria-label={`${course.progress}% progress`}>
          <span style={{width: `${course.progress}%`}} />
        </div>
        <Button href={`/courses/${course.slug}`} variant={course.progress ? 'cta' : 'secondary'}>
          {course.progress ? 'Resume' : 'Start'}
        </Button>
      </div>
    </article>
  );
}

function FeedRailSection({
  rail,
  savedIds,
  onToggleSave,
  onPreview
}: {
  rail: FeedRail;
  savedIds: Set<string>;
  onToggleSave: (courseId: string) => void;
  onPreview: (course: Course) => void;
}) {
  return (
    <section className="hub-rail" aria-labelledby={`${rail.id}-title`}>
      <div className="hub-section-heading">
        <div>
          <p className="sm">Discovery rail</p>
          <h2 id={`${rail.id}-title`}>{rail.title}</h2>
        </div>
        <p>{rail.subtitle}</p>
      </div>
      <RailViewport label={rail.title}>
        {rail.courses.map((course) => (
          <CourseCard
            course={course}
            key={`${rail.id}-${course.id}`}
            onPreview={onPreview}
            onToggleSave={onToggleSave}
            saved={savedIds.has(course.id)}
          />
        ))}
      </RailViewport>
    </section>
  );
}

function TrackEcosystems({
  tracks,
  selectedTrack,
  selectedNode,
  onSelectTrack,
  onSelectNode
}: {
  tracks: TrackEcosystem[];
  selectedTrack: CourseTrack;
  selectedNode: string | null;
  onSelectTrack: (track: CourseTrack) => void;
  onSelectNode: (nodeId: string) => void;
}) {
  const active = tracks.find((track) => track.track === selectedTrack) ?? tracks[0];

  return (
    <section className="hub-band hub-band--dark">
      <div className="hub-section-heading">
        <div>
          <p className="sm">Track ecosystems</p>
          <h2>{active.track} Universe</h2>
        </div>
        <p>{active.tagline}</p>
      </div>

      <div className="track-tabs" role="tablist" aria-label="Course tracks">
        {tracks.map((track) => (
          <button
            aria-selected={track.track === selectedTrack}
            className={track.track === selectedTrack ? 'is-active' : ''}
            key={track.id}
            onClick={() => onSelectTrack(track.track)}
            role="tab"
            type="button"
          >
            {track.track}
          </button>
        ))}
      </div>

      <div className="ecosystem-grid">
        <RailViewport label={`${active.track} roadmap`} className="roadmap-map">
          {active.nodes.map((node, index) => (
            <button
              className={`roadmap-node roadmap-node--${node.status} ${selectedNode === node.id ? 'is-selected' : ''}`}
              key={node.id}
              onClick={() => onSelectNode(node.id)}
              style={{'--node-index': index} as CSSProperties}
              type="button"
            >
              <span>{node.status}</span>
              <strong>{node.title}</strong>
              <small>{node.xp} XP</small>
            </button>
          ))}
        </RailViewport>
        <aside className="mentor-panel">
          <p className="sm">Mentor recommendations</p>
          {active.mentors.map((mentor) => (
            <div className="mentor-card" key={mentor.name}>
              <h3>{mentor.name}</h3>
              <p>{mentor.focus}</p>
              <span>{mentor.recommendation}</span>
            </div>
          ))}
          <div className="badge-cloud">
            {active.badges.map((badge) => (
              <span className="badge badge--premium" key={badge}>{badge}</span>
            ))}
          </div>
          <div className="project-list">
            {active.projects.map((project) => (
              <p key={project}>{project}</p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function ArenaSection({
  arena,
  selectedChallenge,
  onSelectChallenge
}: {
  arena: {
    season: string;
    streak: number;
    xp: number;
    leaderboard: Array<{rank: number; name: string; score: number; badge: string}>;
    challenges: ArenaChallenge[];
  };
  selectedChallenge: string;
  onSelectChallenge: (id: string) => void;
}) {
  const active = arena.challenges.find((challenge) => challenge.id === selectedChallenge) ?? arena.challenges[0];

  return (
    <section className="hub-band hub-band--arena">
      <div className="hub-section-heading">
        <div>
          <p className="sm">Competitive Arena</p>
          <h2>MSC OI Arena</h2>
        </div>
        <p>{arena.season}. Your profile: {arena.xp.toLocaleString()} XP, {arena.streak}-day streak.</p>
      </div>
      <div className="arena-grid">
        <RailViewport label="Arena challenges" className="challenge-stack">
          {arena.challenges.map((challenge) => (
            <button
              className={challenge.id === active.id ? 'is-active' : ''}
              key={challenge.id}
              onClick={() => onSelectChallenge(challenge.id)}
              type="button"
            >
              <span>{challenge.type}</span>
              <strong>{challenge.title}</strong>
              <small>{challenge.rank} / {challenge.timerMinutes} min / {challenge.participants} players</small>
            </button>
          ))}
        </RailViewport>
        <div className="challenge-detail">
          <p className="badge badge--accent">{active.rank}</p>
          <h3>{active.title}</h3>
          <p>{active.reward}</p>
          <div className="timer-box">
            <span>Challenge timer</span>
            <strong>{active.timerMinutes}:00</strong>
          </div>
          <Button href="/game" variant="cta">Open submission system</Button>
        </div>
        <div className="leaderboard-panel">
          <p className="sm">Season leaderboard</p>
          {arena.leaderboard.map((entry) => (
            <div className="leader-row" key={entry.rank}>
              <span>#{entry.rank}</span>
              <strong>{entry.name}</strong>
              <small>{entry.score.toLocaleString()} / {entry.badge}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomsSection({rooms}: {rooms: LearningRoom[]}) {
  return (
    <section className="hub-band">
      <div className="hub-section-heading">
        <div>
          <p className="sm">Learning rooms</p>
          <h2>Discord-like study spaces</h2>
        </div>
        <p>Live chat, study groups, mentor rooms, pair programming, threads, whiteboards, and events.</p>
      </div>
      <RailViewport label="Learning rooms" className="room-grid">
        {rooms.map((room) => (
          <article className="room-card" key={room.id}>
            <span>{room.mode}</span>
            <h3>{room.title}</h3>
            <p>{room.track}</p>
            <strong>{room.membersOnline} online</strong>
            <small>{room.nextEvent}</small>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

function ProjectsSection({projects}: {projects: StudentProject[]}) {
  return (
    <section className="hub-band hub-band--dark">
      <div className="hub-section-heading">
        <div>
          <p className="sm">Projects marketplace</p>
          <h2>Build, fork, recruit, review</h2>
        </div>
        <p>GitHub meets Behance meets Product Hunt for MSC OI student builds.</p>
      </div>
      <RailViewport label="Student projects" className="project-market">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <span>{project.status}</span>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div>{project.teammatesNeeded.map((need) => <small key={need}>{need}</small>)}</div>
            <strong>{project.upvotes} upvotes</strong>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

function AiLayerSection({tools}: {tools: AiTool[]}) {
  return (
    <section className="hub-band hub-band--ai">
      <div className="hub-section-heading">
        <div>
          <p className="sm">AI learning layer</p>
          <h2>Personal guidance without losing the work</h2>
        </div>
        <p>Roadmaps, recommendations, helper hints, quiz generation, recaps, and stuck detection.</p>
      </div>
      <RailViewport label="AI learning tools" className="ai-grid">
        {tools.map((tool) => (
          <article className="ai-card" key={tool.id}>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
            <button type="button">{tool.action}</button>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

export function CoursesCatalogClient() {
  const {data, isLoading} = useQuery({
    queryKey: queryKeys.coursesHub,
    queryFn: getCoursesHub
  });
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<CourseTrack | 'All'>('All');
  const [levelFilter, setLevelFilter] = useState<CourseLevel | 'All'>('All');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<CourseTrack>('Frontend');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState('css-battle-grid');

  const initializedSavedIds = useMemo(() => {
    if (!data) return savedIds;
    return savedIds.size ? savedIds : new Set(data.profile.savedCourseIds);
  }, [data, savedIds]);

  const searchResults = useMemo(() => {
    if (!data) return [];
    const normalized = query.trim().toLowerCase();
    return data.rails
      .flatMap((rail) => rail.courses)
      .filter((course, index, all) => all.findIndex((item) => item.id === course.id) === index)
      .filter((course) => {
        const matchesQuery =
          normalized.length === 0 ||
          [course.title, course.description, course.track, course.category, ...(course.tags ?? [])]
            .join(' ')
            .toLowerCase()
            .includes(normalized);
        const matchesTrack = trackFilter === 'All' || course.track === trackFilter;
        const matchesLevel = levelFilter === 'All' || course.level === levelFilter;
        return matchesQuery && matchesTrack && matchesLevel;
      });
  }, [data, levelFilter, query, trackFilter]);

  if (isLoading || !data) {
    return (
      <section className="courses-hub courses-hub--loading">
        <div className="container">
          <p className="sm">MSC OI Learning Platform</p>
          <h1>Building your discovery feed...</h1>
        </div>
      </section>
    );
  }

  const toggleSave = (courseId: string) => {
    setSavedIds((current) => {
      const next = new Set(current.size ? current : data.profile.savedCourseIds);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });
  };

  return (
    <main className="courses-hub">
      <section className="courses-hero">
        <div className="container courses-hero__grid">
          <div>
            <p className="sm">MSC OI Learning Platform</p>
            <h1>Discover. Learn. Compete. Build.</h1>
            <p className="lg">
              A dynamic learning hub for Frontend, Backend, UI/UX, Cybersecurity,
              and Game Development students.
            </p>
            <div className="courses-hero__actions">
              <Button href="#discovery" variant="cta">Explore feed</Button>
              <Button href="#arena" variant="light">Enter arena</Button>
            </div>
          </div>
          <aside className="profile-panel">
            <p className="sm">Personalization profile</p>
            <h3>{data.profile.primaryTrack} learner</h3>
            <p>Smart shuffle: 70% relevant / 20% adjacent / 10% exploration.</p>
            <div className="profile-panel__tags">
              {data.profile.interests.map((interest) => <span key={interest}>{interest}</span>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="course-search container" aria-label="Course search and filters">
        <label>
          <span>Search courses, tags, rooms, or skills</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try React, CTF, Figma, API..." />
        </label>
        <div className="filter-row">
          <button className={trackFilter === 'All' ? 'is-active' : ''} onClick={() => setTrackFilter('All')} type="button">All tracks</button>
          {trackOptions.map((track) => (
            <button className={trackFilter === track ? 'is-active' : ''} key={track} onClick={() => setTrackFilter(track)} type="button">{track}</button>
          ))}
        </div>
        <div className="filter-row">
          <button className={levelFilter === 'All' ? 'is-active' : ''} onClick={() => setLevelFilter('All')} type="button">All levels</button>
          {levelOptions.map((level) => (
            <button className={levelFilter === level ? 'is-active' : ''} key={level} onClick={() => setLevelFilter(level)} type="button">{level}</button>
          ))}
        </div>
        {(query || trackFilter !== 'All' || levelFilter !== 'All') ? (
          <div className="search-results">
            <p className="sm">{searchResults.length} matches</p>
            <RailViewport label="Search results">
              {searchResults.map((course) => (
                <CourseCard
                  course={course}
                  key={course.id}
                  onPreview={setPreviewCourse}
                  onToggleSave={toggleSave}
                  saved={initializedSavedIds.has(course.id)}
                />
              ))}
            </RailViewport>
          </div>
        ) : null}
      </section>

      <div className="container discovery-stack" id="discovery">
        {data.rails.map((rail) => (
          <FeedRailSection
            key={rail.id}
            onPreview={setPreviewCourse}
            onToggleSave={toggleSave}
            rail={rail}
            savedIds={initializedSavedIds}
          />
        ))}
      </div>

      <TrackEcosystems
        onSelectNode={setSelectedNode}
        onSelectTrack={setSelectedTrack}
        selectedNode={selectedNode}
        selectedTrack={selectedTrack}
        tracks={data.tracks}
      />

      <div id="arena">
        <ArenaSection arena={data.arena} onSelectChallenge={setSelectedChallenge} selectedChallenge={selectedChallenge} />
      </div>

      <RoomsSection rooms={data.rooms} />
      <ProjectsSection projects={data.projects} />
      <AiLayerSection tools={data.aiTools} />

      {previewCourse ? (
        <div className="preview-drawer" role="dialog" aria-label={`Preview ${previewCourse.title}`}>
          <button aria-label="Close preview" onClick={() => setPreviewCourse(null)} type="button">Close</button>
          <p className="sm">{previewCourse.track} / {previewCourse.level}</p>
          <h2>{previewCourse.title}</h2>
          <p>{previewCourse.description}</p>
          <div>
            {(previewCourse.outcomes ?? []).map((outcome) => <span key={outcome}>{outcome}</span>)}
          </div>
          <Button href={`/courses/${previewCourse.slug}`} variant="cta">Open course</Button>
        </div>
      ) : null}
    </main>
  );
}
