import { experience } from '../data'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading number="02" title="Experience" />
      <div className="flex flex-col gap-10">
        {experience.map((job) => (
          <div key={job.role} className="grid gap-2 sm:grid-cols-[220px_1fr]">
            <div>
              <p className="mono text-sm text-violet-400">{job.timeframe}</p>
              <p className="mt-1 text-sm text-neutral-500">{job.location}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {job.role} <span className="text-neutral-500">· {job.org}</span>
              </h3>
              <ul className="mt-3 flex flex-col gap-2">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                    <span className="mono mt-1 shrink-0 text-violet-400">▹</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
