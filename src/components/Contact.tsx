import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="mono mb-4 text-violet-400">05. What's next?</p>
      <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Get in touch</h2>
      <p className="mx-auto mt-6 max-w-md leading-relaxed text-neutral-400">
        I'm always open to new opportunities, internships, and interesting projects. Feel free to
        reach out, I'll get back to you as soon as I can.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mono mt-8 inline-block rounded border border-violet-400 px-8 py-3 text-sm text-violet-300 transition hover:bg-violet-400/10"
      >
        Say hello
      </a>
    </section>
  )
}
