import SectionHeading from '../common/SectionHeading'

function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk about your child's future"
        description="Reach out to learn more about enrollment, open houses, and how we bring CBC learning to life."
        align="center"
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_0.95fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-soft">
          <h3 className="text-2xl font-semibold text-slate-950">Visit our campus</h3>
          <p className="mt-4 text-slate-600">123 Learning Avenue, Nairobi, Kenya</p>
          <p className="mt-4 text-slate-600">Monday – Friday: 7:30 AM – 4:00 PM</p>
          <p className="mt-4 text-slate-600">Saturday: 9:00 AM – 1:00 PM</p>

          <div className="mt-10 space-y-4 rounded-[1.75rem] bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Contact details</p>
            <p className="font-semibold text-slate-950">info@brightfutureacademy.org</p>
            <p className="font-semibold text-slate-950">+254 700 123 456</p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-soft">
          <form className="space-y-6">
            <label className="block text-sm font-semibold text-slate-800">
              Full name
              <input
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                type="text"
                placeholder="Your full name"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Email address
              <input
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                type="email"
                placeholder="you@example.com"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Message
              <textarea
                className="mt-3 w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                rows="6"
                placeholder="Tell us how we can help your family"
              />
            </label>

            <button className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700" type="submit">
              Send message
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default ContactPage
