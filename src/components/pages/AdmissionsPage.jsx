import SectionHeading from '../common/SectionHeading'
import { admissionSteps, admissionsItems } from '../../data/siteContent'

function AdmissionsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Admissions"
        title="A smooth, supportive enrollment path"
        description="From first inquiry to welcoming day, we guide families through each step of joining Bright Future Academy."
        align="center"
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
        <section className="space-y-6">
          {admissionSteps.map((step) => (
            <article key={step.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1">
              <h3 className="text-2xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-4 text-slate-600">{step.text}</p>
            </article>
          ))}
        </section>

        <aside className="rounded-[2rem] border border-slate-200 bg-sky-50 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-600">Need help?</p>
          <h3 className="mt-4 text-2xl font-semibold text-slate-950">Admissions support</h3>
          <p className="mt-6 text-slate-600">
            Our team is ready to answer questions, help families register, and provide guidance on CBC placement and scholarships.
          </p>

          <div className="mt-8 space-y-4 rounded-[1.75rem] bg-white p-6 shadow-sm">
            {admissionsItems.map((item) => (
              <div key={item.title}>
                <h4 className="font-semibold text-slate-950">{item.title}</h4>
                <p className="mt-2 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}

export default AdmissionsPage
