import Container from '../components/layout/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ScrollReveal from '../components/ui/ScrollReveal'
import Timeline from '../components/ui/Timeline'
import { workExperiences } from '../data/experience'

export default function WorkExperience() {
  return (
    <section id="work" className="section-apple bg-white">
      <Container>
        <ScrollReveal>
          <SectionLabel>Work Experience</SectionLabel>
          <h2 className="font-display font-semibold text-[clamp(1.8rem,3.5vw,2.8rem)] lg:text-[48px] leading-[1.08] tracking-[-0.01em] lg:tracking-[-0.144px] text-[#1d1d1f]">
            Where I&apos;ve worked
          </h2>
        </ScrollReveal>

        <div className="mt-12">
          <Timeline entries={workExperiences} variant="numbered" />
        </div>
      </Container>
    </section>
  )
}
