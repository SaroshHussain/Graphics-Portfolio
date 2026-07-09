import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { blogPosts } from '../data/portfolio'

export function BlogSection() {
  const featured = blogPosts.find((post) => post.featured)
  const others = blogPosts.filter((post) => !post.featured)

  return (
    <section id="blog" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Design Blog"
          title="Thoughts on branding, process, and visual strategy"
          description="A modern editorial feed designed for future design-focused writing and behind-the-scenes narratives."
        />

        {featured ? (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-8 grid overflow-hidden rounded-3xl border border-white/10 bg-slate-900/45 lg:grid-cols-2"
          >
            <img src={featured.image} alt={featured.title} loading="lazy" className="h-full min-h-[260px] w-full object-cover" />
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-violet-200">Featured · {featured.category}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{featured.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{featured.excerpt}</p>
              <p className="mt-4 text-xs text-slate-400">{featured.date} · {featured.readingTime}</p>
            </div>
          </motion.article>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {others.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/45"
            >
              <img src={post.image} alt={post.title} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-violet-200">{post.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
                <p className="mt-4 text-xs text-slate-400">{post.date} · {post.readingTime}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
