import { education, profile } from '../data'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading number="01" title="About" />
      <div className="grid gap-10 sm:grid-cols-[2fr_1fr]">
        <p className="leading-relaxed text-neutral-400">
          I'm a Computer Science student at the Georgia Institute of Technology based in{' '}
          {profile.location}. I like building full-stack products end to end, from backend data
          pipelines to the interfaces people actually touch, and I'm especially interested in
          how AI tooling fits into real developer and product workflows.
        </p>
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <p className="mono text-sm font-semibold text-white">{education.school}</p>
          <p className="mt-1 text-sm text-neutral-400">{education.degree}</p>
          <p className="mt-1 text-sm text-neutral-500">{education.timeframe}</p>
          <p className="mono mt-3 text-sm text-violet-400">GPA {education.gpa}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="mono rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
