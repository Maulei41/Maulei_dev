import Container from '../components/layout/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ScrollReveal from '../components/ui/ScrollReveal'
import Timeline from '../components/ui/Timeline'
import { educationExperiences } from '../data/experience'

export default function Education() {
  return (
    <section id="education" className="section-apple bg-[#f5f5f7]">
      <Container>
        <ScrollReveal>
          <SectionLabel>Education</SectionLabel>
          <h2 className="font-display font-semibold text-[clamp(1.8rem,3.5vw,2.8rem)] lg:text-[48px] leading-[1.08] tracking-[-0.01em] lg:tracking-[-0.144px] text-[#1d1d1f]">
            Where I studied
          </h2>
        </ScrollReveal>

        <div className="mt-12">
          {/* Education always uses the ledger layout — the explicit prop
              overrides the ?exp= variant used for comparison. */}
          <Timeline entries={educationExperiences} variant="ledger" />
        </div>
      </Container>
    </section>
  )
}
