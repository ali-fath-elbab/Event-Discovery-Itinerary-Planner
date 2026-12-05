import { Link } from 'react-router-dom'
import { FaIcon } from './Icon.jsx'

const companyLinks = [
  'About Us',
  'Contact Us',
  'Careers',
  'Policies',
  'Privacy Policy',
  'FAQs',
]
const socialLinks = [
  { name: 'Website', icon: 'globe' },
  { name: 'Instagram', icon: 'instagram', style: 'brands' },
  { name: 'TikTok', icon: 'tiktok', style: 'brands' },
  { name: 'Facebook', icon: 'facebook', style: 'brands' },
]

export default function Footer() {
  return (
    <footer
      id="footer-section"
      className="mt-16 w-full border-t border-gray-100 bg-white pb-12 pt-16 text-xs text-gray-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-gray-100 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-black text-slate-950 shadow-xs">
                <FaIcon name="ticket" className="text-sm" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-950">
                ENTRADA
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-gray-500">
              Your premier ticketing destination for live concerts, theater, sports,
              and cultural entertainment.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Tickets on Sale
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/events" className="transition hover:text-slate-950">
                  All Tickets on Sale
                </Link>
              </li>
              <li>
                <a href="#" className="transition hover:text-slate-950">
                  my booking
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              {companyLinks.map((label) => (
                <li key={label}>
                  <a href="#" className="transition hover:text-slate-950">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5">
              <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Need some help?
              </h4>
              <p className="mb-4 text-xs text-gray-500">
                Contact our team anytime for dedicated ticket assistance.
              </p>

              <div className="mb-4 flex flex-wrap items-center gap-2">
                <a
                  href="tel:16826"
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-gray-300"
                >
                  <FaIcon name="phone" className="text-emerald-600" />
                  <span>Call Center</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-gray-300"
                >
                  <FaIcon name="comments" className="text-amber-600" />
                  <span>Live Chat</span>
                </a>
              </div>

              <div className="flex items-center gap-2 border-t border-gray-200/60 pt-2">
                {socialLinks.map(({ name, icon, style }) => (
                  <a
                    key={name}
                    href="#"
                    aria-label={name}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
                  >
                    <FaIcon
                      name={icon}
                      style={style ?? 'solid'}
                      className="text-xs"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-gray-400 sm:flex-row">
          <p>© ENTRADA 2026 - All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition hover:text-slate-700">
              Privacy
            </a>
            <a href="#" className="transition hover:text-slate-700">
              Terms
            </a>
            <a href="#" className="transition hover:text-slate-700">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
