import { motion as Motion } from 'motion/react'
import { Contact, LayeredSection, PageSEO } from '../components'

export function ContactPage({
  contactLinks,
  inquiryTopics,
  freelanceTracks,
  brandProfile,
  onCopyContact,
  copiedValue,
}) {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="subpage-layered-flow"
    >
      <PageSEO
        title="Hire & Contact Mohamed Mufassir | Custom Software, Hardware, IoT & Opportunities"
        description="Contact Mohamed Mufassir (+94 77 423 3426, +94 71 423 3425, mufassirriswan@gmail.com) for custom Software, Websites, IoT, Embedded Hardware, Robotics builds, or career opportunities."
        path="/contact"
        keywords="Hire Mohamed Mufassir, Freelance Embedded Engineer Sri Lanka, IoT Developer, Robotics Freelancer, Software Developer Sri Lanka"
      />

      <section className="subpage-navy-hero" data-surface="navy">
        <div className="subpage-banner">
          <span className="section-eyebrow">04 / INQUIRIES, SERVICES &amp; OPPORTUNITIES</span>
          <h1 className="subpage-headline">
            Let&apos;s Work <span className="hero-headline-dual-1">Together</span> &amp;{' '}
            <span className="hero-headline-dual-2">Build</span>
          </h1>
          <p className="detail-lead-copy">
            Direct channels for custom website &amp; software builds, embedded hardware &amp; IoT prototypes, R&amp;D partnerships, and career opportunities.
          </p>
        </div>
      </section>

      <LayeredSection
        surface="ash"
        prevSurface="navy"
        transition="bevel"
        sectionTag="DIRECT CONTACT & INQUIRY BRIEF"
      >
        <Contact
          contactLinks={contactLinks}
          inquiryTopics={inquiryTopics}
          freelanceTracks={freelanceTracks}
          brandProfile={brandProfile}
          onCopyContact={onCopyContact}
          copiedValue={copiedValue}
          showScopeStrip
        />
      </LayeredSection>
    </Motion.div>
  )
}
