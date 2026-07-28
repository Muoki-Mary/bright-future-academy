import { motion } from 'framer-motion'

function SectionCards({ id, eyebrow, title, description, items, variant = 'default' }) {
  const gridClass = variant === 'gallery' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'

  return (
    <section id={id} className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-600">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-slate-600">{description}</p> : null}
        </div>

        <div className={`grid gap-6 ${gridClass}`}>
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`rounded-[1.75rem] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                variant === 'gallery'
                  ? 'bg-slate-950 text-white'
                  : 'bg-white border border-slate-200 text-slate-950'
              }`}
            >
              {variant === 'gallery' ? (
                <div className="mb-5 overflow-hidden rounded-[1.75rem] bg-slate-900/95">
                  <img src={item.media} alt={item.title} className="h-56 w-full object-cover" />
                </div>
              ) : null}

              {item.date ? <p className="text-sm uppercase tracking-[0.28em] text-sky-600">{item.date}</p> : null}
              <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionCards
