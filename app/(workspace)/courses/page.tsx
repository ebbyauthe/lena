import { courses } from "@/lib/mock-data";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              Courses
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">Build your study system by class</h2>
          </div>
          <button className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white">
            Add Course
          </button>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <article key={course.id} className="shell-card rounded-[2rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              {course.code}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">{course.name}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{course.focus}</p>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-700">
              <span>Current grade {course.grade}</span>
              <span>Exam {course.nextExam}</span>
            </div>
            <div className="mt-4 h-3 rounded-full bg-white/80">
              <div
                className="h-3 rounded-full bg-[var(--primary)]"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
