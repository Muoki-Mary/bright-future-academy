import { motion } from 'framer-motion'
import Hero from '../sections/Hero'
import SectionCards from '../common/SectionCards'
import SectionHeading from '../common/SectionHeading'
import {
  admissionSteps,
  admissionsItems,
  approachItems,
  galleryItems,
  heroContent,
  heroStats,
  impactStats,
  newsItems,
  programItems,
  storyItems,
  whyChooseUs,
} from '../../data/siteContent'

function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Hero
        eyebrow={heroContent.eyebrow}
        title={heroContent.title}
        description={heroContent.description}
        primaryCta={heroContent.primaryCta}
        secondaryCta={heroContent.secondaryCta}
        secondaryHref={heroContent.secondaryHref}
      />

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {heroStats.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-6 text-center shadow-soft"
          >
            <p className="text-3xl font-semibold text-slate-950">{item.value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-sky-600">{item.label}</p>
          </motion.article>
        ))}
      </section>

      <section id="about" className="mt-20 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:p-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Our Story"
            title="From community roots to joyful school days"
            description="Bright Future Academy began as a neighborhood initiative, growing into a school where every learner receives guidance, challenge, and community support."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {storyItems.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-2xl">
                {item.media}
              </div>
              <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="impact" className="mt-20 px-0 py-16 sm:px-4 lg:px-0">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Our Impact"
            title="Numbers that tell the story of our care and growth"
            align="center"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {impactStats.map((item) => (
              <article
                key={item.label}
                className="rounded-[2rem] bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-600 p-8 text-white shadow-soft"
              >
                <p className="text-4xl font-semibold">{item.value}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.24em] text-sky-100/90">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="mt-20 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:p-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Our Approach"
            title="A supportive framework for school, wellbeing, and community"
            description="Every learner at Bright Future Academy receives caring guidance, competency-based learning, and meaningful opportunities inside and outside the classroom."
            align="center"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {approachItems.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm"
              >
                <p className="text-3xl">{item.icon}</p>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="mt-20 px-0 py-16 sm:px-4 lg:px-0">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Why choose us"
            title="When families choose Bright Future Academy"
            description="We combine excellent teaching, strong care, and meaningful community experiences in a modern CBC school environment."
            align="center"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {whyChooseUs.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="academics" className="mt-20 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:p-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Programs"
            title="Programs designed for every stage of learning"
            align="center"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {programItems.map((program) => (
              <article
                key={program.title}
                className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-slate-950">{program.title}</h3>
                <p className="mt-4 text-slate-600">{program.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="admissions" className="mt-20 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:p-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Admissions"
            title="Enroll your learner with confidence"
            description="Our admissions process is transparent, supportive, and designed to help families feel comfortable every step of the way."
            align="center"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="grid gap-6">
              {admissionSteps.map((step) => (
                <article
                  key={step.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-slate-600">{step.text}</p>
                </article>
              ))}
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-sky-50 p-8 shadow-soft">
              <h3 className="text-2xl font-semibold text-slate-950">Support for families</h3>
              <div className="mt-6 space-y-4">
                {admissionsItems.map((item) => (
                  <div key={item.title} className="rounded-3xl bg-white p-5 shadow-sm">
                    <h4 className="font-semibold text-slate-950">{item.title}</h4>
                    <p className="mt-2 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionCards
        id="gallery"
        eyebrow="Gallery"
        title="Moments that celebrate student growth"
        description="From arts to science, our community is full of discovery and joy."
        items={galleryItems}
        variant="gallery"
      />

      <SectionCards
        id="news"
        eyebrow="News & Events"
        title="Stay connected with our school community"
        description="Important updates, events, and milestones for families and students."
        items={newsItems}
      />
    </main>
  )
}

export default HomePage
