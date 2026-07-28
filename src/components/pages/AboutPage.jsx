import SectionHeading from '../common/SectionHeading'
import { aboutContent, aboutHighlights } from '../../data/siteContent'

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <SectionHeading
            eyebrow="About"
            title={aboutContent.title}
            description={aboutContent.description}
            align="left"
          />

          <div className="mt-10 space-y-8 text-slate-600">
            <p>{aboutContent.paragraphOne}</p>
            <p>{aboutContent.paragraphTwo}</p>
            <p>{aboutContent.communityDescription}</p>
          </div>
        </section>

        <aside className="rounded-[2rem] border border-slate-200 bg-sky-50 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-600">School highlights</p>
          <div className="mt-8 grid gap-4">
            {aboutHighlights.map((highlight) => (
              <div key={highlight.label} className="rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-3xl font-semibold text-slate-950">{highlight.value}</p>
                <p className="mt-2 text-slate-600">{highlight.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}

export default AboutPage
