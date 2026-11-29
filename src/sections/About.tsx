import Container from '../components/layout/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ScrollReveal from '../components/ui/ScrollReveal'

export default function About() {
  return (
    <section id="about" className="section-apple bg-[#f5f5f7]">
      <Container>
        <ScrollReveal>
          <SectionLabel>About</SectionLabel>
          <h2 className="font-display font-semibold text-[clamp(1.8rem,3.5vw,2.8rem)] lg:text-[48px] leading-[1.08] tracking-[-0.01em] lg:tracking-[-0.144px] text-[#1d1d1f]">
            Who I am
          </h2>
        </ScrollReveal>

        <div className="max-w-[760px] mx-auto mt-12">
          <ScrollReveal delay={1}>
            <div className="space-y-5 text-[0.9rem] leading-[1.6] text-[#424245] prose-width">
              <p>
                I&apos;m a recent Computer Science graduate of the University of Hong Kong,
                now working as a Graduate Trainee at China Mobile Hong Kong across standard
                product delivery and internal tooling. I care about shipping software that
                actually serves people, not just code that compiles.
              </p>
              <p>
                At PORTALVISION I shipped a multilingual React.js eHealth module in 4 languages
                for South Asian communities, and a Spring Boot backend with SQL and Jaspersoft
                reporting for NGO caseworkers. I built a Tesseract OCR receipt pipeline that cut
                manual entry time by 80%, plus an AI-assisted web extension and web UI at China
                Mobile that automate ticket workflows. I believe in clean architecture, CI/CD
                discipline, and technology that bridges real gaps.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
