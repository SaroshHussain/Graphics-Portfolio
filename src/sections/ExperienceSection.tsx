import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { experience } from '../data/profile'

const itemMotion = {
	initial: { opacity: 0, y: 28 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, amount: 0.28 },
}

export function ExperienceSection() {
	return (
		<section id="experience" className="relative py-24 sm:py-28">
			<SectionContainer>
				<SectionHeading
					eyebrow="Experience"
					title="Professional practice across freelance and studio environments"
					description="A concise timeline of work focused on campaign design, branding systems, and production-quality visual execution."
				/>

				<div className="relative">
					<div
						className="pointer-events-none absolute left-[0.9rem] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-violet-300/70 via-sky-300/45 to-transparent sm:left-[1.2rem]"
						aria-hidden="true"
					/>

					<div className="grid gap-6">
						{experience.map((entry, index) => (
							<motion.article
								key={`${entry.role}-${entry.period}`}
								initial={itemMotion.initial}
								whileInView={itemMotion.whileInView}
								viewport={itemMotion.viewport}
								transition={{ duration: 0.6, delay: index * 0.08 }}
								className="relative pl-9 sm:pl-12"
							>
								<span
									className="absolute left-[0.55rem] top-2 h-3 w-3 rounded-full border border-white/20 bg-gradient-to-r from-violet-400 to-sky-400 shadow-[0_0_0_4px_rgba(15,23,42,0.95)] sm:left-[0.9rem]"
									aria-hidden="true"
								/>

								<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_18px_40px_rgba(2,6,23,0.3)] backdrop-blur-md sm:p-6">
									<p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
										{entry.period}
									</p>

									<h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
										{entry.role}
										{entry.company ? (
											<span className="ml-2 text-base font-medium text-slate-300">
												at {entry.company}
											</span>
										) : null}
									</h3>

									<p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
										{entry.summary}
									</p>
								</div>
							</motion.article>
						))}
					</div>
				</div>
			</SectionContainer>
		</section>
	)
}
