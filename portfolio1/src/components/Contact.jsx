import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle, Send } from 'lucide-react'
import { SplitText } from './TextAnimations'

export function Contact({
  contactLinks,
  inquiryTopics,
  freelanceTracks,
  brandProfile,
  onCopyContact,
  copiedValue,
  selectedTopicOverride,
  onTopicChange,
  showScopeStrip = true,
}) {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic')
  const matchedTopic =
    inquiryTopics.find((t) => t.toLowerCase() === (initialTopic || '').toLowerCase()) ||
    inquiryTopics[0] ||
    'Software & Website'

  const emailContact = contactLinks.find((c) => c.label.toLowerCase() === 'email')
  const primaryPhone = contactLinks.find((c) => c.whatsapp)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [localTopic, setLocalTopic] = useState(matchedTopic)
  const [message, setMessage] = useState('')

  const selectedTopic =
    selectedTopicOverride && inquiryTopics.includes(selectedTopicOverride)
      ? selectedTopicOverride
      : localTopic

  const setSelectedTopic = (nextTopic) => {
    setLocalTopic(nextTopic)
    onTopicChange?.(nextTopic)
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    if (!emailContact) return
    const subject = encodeURIComponent(`[Inquiry] ${selectedTopic} — ${name || 'Project / Opportunity'}`)
    const body = encodeURIComponent(
      `Hi Mufassir,\n\nName: ${name || 'Not provided'}\nEmail: ${senderEmail || 'Not provided'}\nTopic: ${selectedTopic}\n\n${message || 'Interested in working together or discussing an opportunity.'}`
    )
    window.location.href = `mailto:${emailContact.value}?subject=${subject}&body=${body}`
  }

  const handleWhatsAppSubmit = () => {
    const waBase = primaryPhone?.whatsapp || 'https://wa.me/94774233426'
    const text = encodeURIComponent(
      `Hi Mufassir, I'm ${name || 'reaching out'} regarding ${selectedTopic}. ${message || 'Let’s discuss details!'}`
    )
    window.open(`${waBase}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="section-open contact-layered-shell" id="contact">
      <div className="contact-split-layout">
        {/* Left Side: Direct Channels (Gmail, Both Phone/WhatsApp Lines, LinkedIn, GitHub) */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48 }}
          className="contact-left-col"
        >
          <span className="section-eyebrow">Direct Inquiries &amp; Collaboration</span>
          <h2 className="contact-big-title">
            <SplitText text="Let's build your next system." mode="words" />
          </h2>
          <p className="contact-lead-copy">
            Whether you need a custom website or POS platform, an ESP32 IoT or hardware prototype, or want to discuss an engineering opportunity — let&apos;s talk directly.
          </p>

          <div className="contact-direct-list">
            {contactLinks.map((item) => {
              const isExternal = /^https?:/i.test(item.href)
              const copyTarget = item.rawValue || item.value
              const isCopied = copiedValue === copyTarget
              return (
                <div key={item.label} className="contact-direct-row">
                  <span className="contact-direct-label">{item.label}</span>
                  <div className="contact-direct-actions">
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer noopener' : undefined}
                      className="contact-direct-link"
                    >
                      <span>{item.value}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    {item.whatsapp && (
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="contact-copy-inline wa"
                        aria-label={`Chat on WhatsApp ${item.value}`}
                        title="WhatsApp"
                      >
                        <MessageCircle size={13} />
                        <span>WA</span>
                      </a>
                    )}
                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() =>
                          onCopyContact(
                            copyTarget,
                            item.label.toLowerCase().includes('phone') ? 'Phone number' : 'Email'
                          )
                        }
                        className="contact-copy-inline"
                        aria-label={`Copy ${item.value}`}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })}

            <div className="contact-direct-row">
              <span className="contact-direct-label">Base</span>
              <span className="contact-base-loc">
                <MapPin size={14} aria-hidden="true" />
                {brandProfile.location}
              </span>
            </div>
          </div>
        </Motion.div>

        {/* Right Side: Structured Elevated Inquiry Form Card */}
        <Motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: 0.08 }}
          onSubmit={handleInquirySubmit}
          className="contact-form-card"
        >
          <div className="contact-form-head">
            <span className="form-head-kicker">PROJECT &amp; OPPORTUNITY BRIEF</span>
            <h3>Send an Inquiry</h3>
          </div>

          <div className="form-row-two">
            <label className="underline-field">
              <span>Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
              />
            </label>

            <label className="underline-field">
              <span>Your Email</span>
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </label>
          </div>

          <div className="topic-selector-block">
            <span className="topic-label">Inquiry Category</span>
            <div className="topic-chips-wrap">
              {inquiryTopics.map((topic) => {
                const active = selectedTopic === topic
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`topic-chip ${active ? 'is-active' : ''}`}
                  >
                    {topic}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="underline-field">
            <span>Project Details or Opportunity</span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the website, desktop app, IoT device, embedded hardware prototype, or career opportunity..."
            />
          </label>

          <div className="form-submit-row">
            <button type="submit" className="btn-dual-gradient">
              <Send size={15} aria-hidden="true" />
              <span>Send via Email</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppSubmit}
              className="btn-outline-clean wa-btn"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Quick Chat</span>
            </button>
          </div>
        </Motion.form>
      </div>

      {/* Optional Freelance Focus Scope Strip */}
      {showScopeStrip && freelanceTracks?.length > 0 && (
        <div className="contact-scope-strip">
          {freelanceTracks.map((track) => (
            <button
              key={track.num}
              type="button"
              onClick={() => setSelectedTopic(track.topic)}
              className={`contact-scope-item ${selectedTopic === track.topic ? 'is-selected' : ''}`}
            >
              <span className="scope-num">{track.num}</span>
              <strong>{track.title}</strong>
              <p>{track.description}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
