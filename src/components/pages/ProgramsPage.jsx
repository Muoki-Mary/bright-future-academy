import SectionHeading from '../common/SectionHeading'
import { programItems } from '../../data/siteContent'

function ProgramsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Programs"
        title="Our academic and enrichment learning pathways"
        description="A range of programs for primary CBC, creative exploration, and extracurricular growth."
        align="center"
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {programItems.map((program) => (
          <article key={program.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1">
            <h3 className="text-2xl font-semibold text-slate-950">{program.title}</h3>
            <p className="mt-4 text-slate-600">{program.text}</p>
          </article>
        ))}
      </div>
    </main>
  )
}

export default ProgramsPage
