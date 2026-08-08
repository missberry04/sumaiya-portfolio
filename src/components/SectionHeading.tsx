export default function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <h2 className="whitespace-nowrap text-2xl font-bold text-white">
        <span className="mono mr-2 text-violet-400">{number}.</span>
        {title}
      </h2>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  )
}
