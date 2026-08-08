import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8">
      <div className="mono mx-auto flex max-w-5xl flex-col items-center gap-4 text-xs text-neutral-500 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-6">
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-violet-400">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-violet-400">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-violet-400">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
