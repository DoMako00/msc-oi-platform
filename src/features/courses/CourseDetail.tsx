import Button from '@/components/Button/Button';
import type {Course} from './types';
import './CourseDetail.css';

export function CourseDetail({course}: {course: Course}) {
  const lectureCount = course.chapters.reduce(
    (total, chapter) => total + chapter.lectures.length,
    0
  );

  return (
    <section className="app-shell course-detail-shell">
      <div className="container">
        <div className="course-detail-layout">
          <div className="app-header">
            <p className="sm">{course.track} / {course.level}</p>
            <h1>{course.title}</h1>
            <p className="lg mt-5">{course.description}</p>
            <div className="course-detail-meta">
              <span>{course.instructor ?? 'MSC OI mentor'}</span>
              <span>{course.durationMinutes ?? 0} min</span>
              <span>{course.enrolledCount?.toLocaleString() ?? 'New'} learners</span>
              <span>{course.rating ?? 4.7} rating</span>
            </div>
            <div className="progress-track mt-8">
              <span style={{width: `${course.progress}%`}} />
            </div>
            <p className="sm mt-3">{course.progress}% complete / {lectureCount} lectures</p>
            <div className="course-detail-actions">
              <Button href="#chapters" variant="cta">Resume course</Button>
              <Button href="/game" variant="secondary">Practice track</Button>
            </div>

            <div className="course-detail-chip-grid" aria-label="Course tags">
              {(course.tags ?? []).map((tag) => <span key={tag}>{tag}</span>)}
            </div>

            <article className="course-detail-outcomes">
              <p className="sm">What you will ship</p>
              <div>
                {(course.outcomes ?? []).map((outcome) => <span key={outcome}>{outcome}</span>)}
              </div>
            </article>
          </div>

          <div className="course-chapters" id="chapters">
            {course.chapters.map((chapter, chapterIndex) => (
              <article className="app-panel course-chapter-card" key={chapter.id}>
                <p className="sm">Chapter {chapterIndex + 1}</p>
                <h3>{chapter.title}</h3>
                <div className="mt-6 grid gap-3">
                  {chapter.lectures.map((lecture, lectureIndex) => (
                    <a
                      className="app-list-row course-lesson-row"
                      href={`/courses/${course.slug}/chapters/${chapter.id}/lectures/${lecture.id}`}
                      key={lecture.id}
                    >
                      <div>
                        <p>{lectureIndex + 1}. {lecture.title}</p>
                        <p className="sm">{lecture.type} / {lecture.durationMinutes} min</p>
                      </div>
                      <p className={`badge ${lecture.completed ? 'badge--active' : 'badge--brand'}`}>{lecture.completed ? 'Done' : 'Start'}</p>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
