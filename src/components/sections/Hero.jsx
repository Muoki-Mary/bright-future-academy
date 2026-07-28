import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import heroImage from '../../assets/school-building.png'
import openHouseImage from '../../assets/hero.png'

function Hero({ eyebrow, title, description, primaryCta, secondaryCta, secondaryHref }) {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-sky-50 px-6 py-10 shadow-soft sm:px-10 lg:px-12 lg:py-14"
    >
      <div className="grid gap-10 lg:grid-cols-[1.35fr_0.95fr]">
        <div className="flex flex-col justify-center gap-8">
          <span className="inline-flex max-w-max items-center rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-sky-700 shadow-sm">
            Trusted by caring families
          </span>

          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="left"
          />

          <div className="flex flex-wrap gap-4">
            <Link
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700"
              to="/programs"
            >
              {primaryCta}
              <FiArrowRight className="ml-2" />
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
              to={secondaryHref || '/contact'}
            >
              {secondaryCta}
            </Link>
          </div>
        </div>

        <div className="grid gap-5">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
            <img src={heroImage} alt="Students engaging in learning at Bright Future Academy" className="h-full w-full object-cover" />
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-0 text-white shadow-soft overflow-hidden">
            <div className="overflow-hidden">
              <img src={openHouseImage} alt="Families and students at an open house event" className="w-full h-40 object-cover" loading="lazy" />
            </div>

            <div className="p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800 text-2xl">✨</div>
              <h3 className="mt-4 text-2xl font-semibold">Open house this month</h3>
              <p className="mt-3 text-slate-300">Meet our teachers and explore our campus community.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default Hero
