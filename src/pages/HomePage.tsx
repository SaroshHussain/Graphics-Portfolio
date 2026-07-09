import { MainLayout } from '../layouts/MainLayout'
import { FloatingNav } from '../components/navigation/FloatingNav'
import { AboutSection } from '../sections/AboutSection'
import { BlogSection } from '../sections/BlogSection'
import { BrochuresEditorialSection } from '../sections/BrochuresEditorialSection'
import { CardsCollectionSection } from '../sections/CardsCollectionSection'
import { ContactSection } from '../sections/ContactSection'
import { EducationSection } from '../sections/EducationSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { FlyersExhibitionSection } from '../sections/FlyersExhibitionSection'
import { FooterSection } from '../sections/FooterSection'
import { HeroSection } from '../sections/HeroSection'
import { LogoWallSection } from '../sections/LogoWallSection'
import { PortfolioStorySection } from '../sections/PortfolioStorySection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ServicesSection } from '../sections/ServicesSection'
import { SkillsSection } from '../sections/SkillsSection'
import { SocialMediaShowcaseSection } from '../sections/SocialMediaShowcaseSection'
import { StationerySystemsSection } from '../sections/StationerySystemsSection'
import { UiUxSection } from '../sections/UiUxSection'

const navItems = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'logos', label: 'Logos' },
  { id: 'social-media', label: 'Social' },
  { id: 'flyers', label: 'Flyers' },
  { id: 'brochures', label: 'Brochures' },
  { id: 'stationery', label: 'Stationery' },
  { id: 'cards', label: 'Cards' },
  { id: 'ui-ux', label: 'UI/UX' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'services', label: 'Services' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
]

export function HomePage() {
  return (
    <MainLayout>
      <FloatingNav items={navItems} />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <LogoWallSection />
      <SocialMediaShowcaseSection />
      <PortfolioStorySection />
      <FlyersExhibitionSection />
      <BrochuresEditorialSection />
      <StationerySystemsSection />
      <CardsCollectionSection />
      <UiUxSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ServicesSection />
      <BlogSection />
      <ContactSection />
      <FooterSection />
    </MainLayout>
  )
}
