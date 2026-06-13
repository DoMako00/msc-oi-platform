import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Button from '@/components/Button/Button';
import {courses} from '@/features/courses/mock';
import '@/features/courses/CourseDetail.css';

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
    chapterId: string;
    lectureId: string;
  }>;
};

export default async function LecturePage({params}: Props) {
  const {locale, slug, chapterId, lectureId} = await params;
  setRequestLocale(locale);

  const course = courses.find((item) => item.slug === slug);
  const chapter = course?.chapters.find((item) => item.id === chapterId);
  const lecture = chapter?.lectures.find((item) => item.id === lectureId);

  if (!course || !chapter || !lecture) {
    notFound();
  }

  return (
    <section className="app-shell">
      <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="app-header">
          <p className="sm">{course.title} / {chapter.title}</p>
          <h1>{lecture.title}</h1>
          <p className="lg mt-5">
            {lecture.type === 'video'
              ? 'Watch the briefing, then apply the concept in the guided task.'
              : lecture.type === 'article'
                ? 'Read the implementation notes and complete the practice checklist.'
                : 'Answer the checkpoint prompts to unlock the next practice run.'}
          </p>
          <div className="course-detail-meta">
            <span>{lecture.type}</span>
            <span>{lecture.durationMinutes} min</span>
            <span>{lecture.completed ? 'Completed' : 'In progress'}</span>
          </div>
          <div className="mt-8">
            <Button href={`/courses/${course.slug}`}>Back to course</Button>
          </div>
        </div>
        <article className="app-panel">
          <p className="sm">Lesson workspace</p>
          {lecture.type === 'video' ? (
            <>
              <div className="surface-muted mt-5 grid min-h-72 place-items-center rounded-lg border border-[rgb(var(--border-subtle-rgb)/0.35)]">
                <div className="text-center">
                  <h3>Video briefing</h3>
                  <p className="mt-3">Instructor walkthrough for {lecture.title}.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <p><strong>Practice:</strong> Rebuild the demonstrated pattern in your own project branch.</p>
                <p><strong>Submit:</strong> Share a screenshot, code link, and one decision you changed.</p>
              </div>
            </>
          ) : null}
          {lecture.type === 'article' ? (
            <div className="mt-5 grid gap-5">
              <h3>Implementation notes</h3>
              <p>Read the concept, identify the tradeoff, then apply it to a small MSC OI feature. Focus on clarity, accessibility, and maintainable structure.</p>
              <div className="grid gap-3">
                {['Define the problem', 'Sketch the implementation', 'Build the smallest working version', 'Review edge cases'].map((item) => (
                  <p className="app-list-row" key={item}>{item}</p>
                ))}
              </div>
            </div>
          ) : null}
          {lecture.type === 'quiz' ? (
            <div className="mt-5 grid gap-5">
              <h3>Checkpoint quiz</h3>
              {['Can you explain the concept in one sentence?', 'What bug would this prevent?', 'Where would this appear in the platform?'].map((item, index) => (
                <div className="app-list-row" key={item}>
                  <p>{index + 1}. {item}</p>
                  <span className="badge badge--accent">Think</span>
                </div>
              ))}
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
