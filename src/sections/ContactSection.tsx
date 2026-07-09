import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Contact"
          title="Let's design your next standout story"
          description="Open for freelance and collaborative projects across branding, social campaigns, and UI/UX."
          align="center"
        />

        <div className="mx-auto grid max-w-4xl gap-6 rounded-3xl border border-white/10 bg-slate-900/45 p-6 sm:p-8 lg:grid-cols-[1fr_1fr]">
          <form className="grid gap-3" aria-label="Contact form">
            <input
              type="text"
              placeholder="Your name"
              className="rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-300/45 focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email address"
              className="rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-300/45 focus:outline-none"
            />
            <textarea
              placeholder="Tell me about your project"
              rows={5}
              className="rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-300/45 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-violet-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white"
            >
              Send Inquiry
            </button>
          </form>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <h3 className="text-lg font-semibold text-white">Direct Contact</h3>
            <p className="mt-3 text-sm text-slate-300">Email: {profile.contact.email}</p>
            <p className="mt-2 text-sm text-slate-300">Phone: {profile.contact.phone}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
