import { projects } from '../data'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading number="03" title="Projects" />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex flex-col rounded-lg border border-white/10 bg-white/5 p-6 transition hover:border-violet-400/40 hover:bg-white/[0.07]"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              {project.timeframe && (
                <span className="mono shrink-0 text-xs text-neutral-500">{project.timeframe}</span>
              )}
            </div>
            <ul className="mt-4 flex flex-1 flex-col gap-2">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                  <span className="mono mt-1 shrink-0 text-violet-400">▹</span>
                  {bullet}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-3 text-xs italic text-neutral-600">{project.note}</p>
            )}
            <div className="mono mt-5 flex flex-wrap gap-2 text-xs text-neutral-500">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 px-3 py-1">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mono mt-5 flex gap-5 text-sm">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-400 transition hover:text-violet-300"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
