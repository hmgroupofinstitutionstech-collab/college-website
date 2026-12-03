import { courses, coursesIntro } from "@/data/site";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";

/** "Courses" section — programme cards, each flagged "Coming Soon". */
export default function CoursesSection() {
  return (
    <section id="courses" className="scroll-mt-20 bg-surface-muted py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading title="Our Courses" intro={coursesIntro} />
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <FadeIn key={course.title} delay={index * 80} className="h-full">
                <article className="flex h-full flex-col rounded-xl border border-charcoal/10 bg-white p-6 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    {(course.comingSoon || course.badge) && (
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-right text-[11px] font-semibold uppercase leading-snug tracking-wide text-gold-dark">
                        {course.badge ?? "Coming Soon"}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                    {course.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                    {course.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
