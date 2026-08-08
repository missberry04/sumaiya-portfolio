import { profile } from '../data'

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-5xl flex-col justify-center px-6 pb-24 pt-20 sm:min-h-[85vh] sm:pt-0">
      <p className="mono mb-4 text-violet-400">Hi, my name is</p>
      <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
        {profile.name}.
      </h1>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-500 sm:text-5xl">
        I build things for the web.
      </h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">{profile.blurb}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="mono rounded border border-violet-400 px-6 py-3 text-sm text-violet-300 transition hover:bg-violet-400/10"
        >
          View my projects
        </a>
        <a
          href="#contact"
          className="mono rounded px-6 py-3 text-sm text-neutral-400 transition hover:text-white"
        >
          Get in touch →
        </a>
      </div>
    </section>
  )
}
