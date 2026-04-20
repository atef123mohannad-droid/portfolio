import { Mail, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { motion } from 'framer-motion'

const MotionSection = motion.section

const ContactSection = ({ content, personalInfo, socialLinks }) => (
  <MotionSection
    id="contact"
    className="px-6 py-20 md:py-24"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.45 }}
  >
    <div className="mx-auto max-w-5xl">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-950/30 md:grid-cols-2">
        <div className="space-y-5">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group flex items-center gap-3 text-slate-200 transition hover:text-sky-300"
          >
            <span className="rounded-lg bg-slate-800 p-2">
              <Mail size={18} />
            </span>
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="group flex items-center gap-3 text-slate-200 transition hover:text-sky-300"
          >
            <span className="rounded-lg bg-slate-800 p-2">
              <Phone size={18} />
            </span>
            {personalInfo.phone}
          </a>
          <div className="flex gap-3 pt-2">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <form
          className="space-y-4"
          action={personalInfo.contactFormAction}
          method="POST"
        >
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New portfolio contact message" />
          <input type="hidden" name="_template" value="table" />
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400"
          />
          <textarea
            rows="4"
            name="message"
            placeholder="Tell me about your project"
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400"
          />
          <button
            type="submit"
            className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  </MotionSection>
)

export default ContactSection
