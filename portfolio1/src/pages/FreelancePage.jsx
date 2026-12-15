import { Link } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { LayeredSection, PageSEO, ServicesAndOpportunities, WorkTogether } from '../components'

const BASE_SITE_URL = 'https://www.mohamedmufassir.me'

export function FreelancePage({
  freelanceTracks,
  opportunityCards,
  freelanceFaqs,
  contactLinks,
  projectCards,
  onCopyContact,
  copiedValue,
}) {
  const siteUrl = (import.meta.env.VITE_SITE_URL || BASE_SITE_URL).replace(/\/+$/, '')

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Mohamed Mufassir — Custom Software, IoT, Embedded Systems & Robotics Engineering',
        url: `${siteUrl}/freelance`,
        provider: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: 'Mohamed Mufassir',
        },
        areaServed: ['Sri Lanka', 'Remote Worldwide'],
        serviceType: freelanceTracks.map((t) => t.title),
      },
      {
        '@type': 'FAQPage',
        mainEntity: freelanceFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="subpage-layered-flow"
    >
      <PageSEO
        title="Custom Software, IoT, Hardware & Robotics Services | Mohamed Mufassir"
        description="Commission Mohamed Mufassir for Custom Websites, 3D Web Apps, Desktop POS, ESP32 IoT Systems, Embedded Firmware, and Robotics Prototypes, or connect regarding engineering opportunities."
        path="/freelance"
        keywords="freelance embedded engineer Sri Lanka, freelance IoT developer, freelance robotics prototyper, React Electron Spring Boot freelancer, hire Mohamed Mufassir"
        jsonLd={schemaJsonLd}
      />

      <section className="subpage-navy-hero" data-surface="navy">
        <div className="subpage-banner">
          <span className="section-eyebrow">CUSTOM SERVICES, R&amp;D &amp; OPPORTUNITIES</span>
          <h1 className="subpage-headline">
            Software, <span className="hero-headline-dual-1">Hardware</span> &amp;{' '}
            <span className="hero-headline-dual-2">IoT</span> Solutions
          </h1>
          <p className="detail-lead-copy">
            Available for custom commercial websites, desktop POS tools, ESP32 IoT devices, bare-metal embedded firmware, robotics prototypes, and high-impact engineering collaborations.
          </p>
        </div>
      </section>

      <LayeredSection
        surface="white"
        prevSurface="navy"
        transition="bevel"
        sectionTag="01 // CUSTOM SERVICES & OPEN OPPORTUNITIES"
      >
        <ServicesAndOpportunities
          freelanceTracks={freelanceTracks}
          opportunityCards={opportunityCards}
        />
      </LayeredSection>

      <LayeredSection
        surface="ash"
        prevSurface="white"
        transition="step"
        sectionTag="02 // PROOF OF WORK & FAQ"
      >
        <div className="section-open">
          <div className="section-heading">
            <span className="section-eyebrow">Track Case Studies</span>
            <h2 className="section-title">Proof of Work Across Disciplines</h2>
          </div>

          <div className="learnings-ledger">
            {freelanceTracks.map((track) => {
              const proofProjects = (track.relatedSlugs || [])
                .map((slug) => projectCards.find((p) => p.slug === slug))
                .filter(Boolean)

              return (
                <article key={track.num} className="learning-entry">
                  <div className="learning-entry-head">
                    <span className="wt-track-num">{track.num}</span>
                    <div>
                      <span className="learning-focus-tag">{track.topic}</span>
                      <h2>{track.title}</h2>
                    </div>
                  </div>
                  <p className="learning-summary">{track.description}</p>
                  {proofProjects.length > 0 && (
                    <div className="learning-project-links">
                      <span className="learning-links-label">Shipped Examples:</span>
                      <div className="learning-link-row">
                        {proofProjects.map((proj) => (
                          <Link
                            key={proj.slug}
                            to={`/projects/${proj.slug}`}
                            className="btn-outline-clean detail-chip-link"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <div className="freelance-faq-block">
            <div className="detail-related-head">
              <span className="section-eyebrow">COLLABORATION FAQ</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="faq-ledger">
              {freelanceFaqs.map((faq) => (
                <div key={faq.question} className="faq-row">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </LayeredSection>

      <LayeredSection
        id="inquiries"
        surface="navy"
        prevSurface="ash"
        transition="curve"
        sectionTag="03 // START A CONVERSATION"
      >
        <WorkTogether
          freelanceTracks={freelanceTracks}
          contactLinks={contactLinks}
          onCopyContact={onCopyContact}
          copiedValue={copiedValue}
        />
      </LayeredSection>
    </Motion.div>
  )
}
