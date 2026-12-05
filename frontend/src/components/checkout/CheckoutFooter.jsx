import { Link } from 'react-router-dom'
import ProfileFooter from '../profile/ProfileFooter.jsx'

const ticketLinks = [
  { label: 'All Tickets on Sale', to: '/events' },
  { label: 'Featured Concerts', to: '/events/7' },
  { label: 'Ticket Outlets' },
  {
    label: 'My Bookings',
    to: '/dashboard',
    className: 'transition-colors text-primary-container font-bold',
  },
]

const companyLinks = [
  { label: 'About ENTRADA', to: '/' },
  { label: 'Contact & Press' },
  { label: 'Careers & Partners' },
  { label: 'Terms & Conditions' },
]

const policyLinks = ['Privacy Policy', 'Purchase Terms', 'Help Center']

const socialLinks = [
  { label: 'Instagram', icon: 'photo_camera' },
  { label: 'Website', icon: 'public' },
  { label: 'Social feed', icon: 'tag' },
  { label: 'TikTok', icon: 'music_note' },
]

const linkClass =
  'font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors'
const supportClass =
  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-card text-text-primary font-label-sm text-label-sm shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-surface-variant transition-colors'

function FooterLinks({ title, items, onInfo }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-headline-sm text-headline-sm text-text-primary mb-1">
        {title}
      </h4>
      <nav className="flex flex-col gap-2.5" aria-label={title}>
        {items.map(({ label, to, className = linkClass }) =>
          to ? (
            <Link key={label} className={className} to={to}>
              {label}
            </Link>
          ) : (
            <button
              key={label}
              type="button"
              className={className + ' text-left'}
              onClick={() => onInfo(label)}
            >
              {label}
            </button>
          ),
        )}
      </nav>
    </div>
  )
}

export default function CheckoutFooter({ onInfo }) {
  return (
    <ProfileFooter className="w-full bg-surface-card shadow-[0_-1px_8px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin py-space-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-xl">
          <div className="flex flex-col gap-space-sm">
            <div className="font-headline-sm text-headline-sm text-text-primary tracking-tight font-extrabold">
              ENTRADA
            </div>
            <p className="font-body-sm text-body-sm text-text-muted max-w-xs leading-relaxed">
              Your premier ticketing destination for live concerts, theater, sports,
              and cultural entertainment.
            </p>
          </div>
          <FooterLinks title="Tickets on Sale" items={ticketLinks} onInfo={onInfo} />
          <FooterLinks title="Company" items={companyLinks} onInfo={onInfo} />
          <div className="flex flex-col gap-4">
            <div className="p-space-md rounded-2xl bg-surface-subtle flex flex-col gap-space-xs">
              <span className="font-headline-sm text-headline-sm text-text-primary">
                Support Helpline
              </span>
              <p className="font-body-sm text-body-sm text-text-muted">
                Dedicated ticket and seat reservation assistance available 24/7.
              </p>
              <div className="flex items-center gap-space-sm mt-space-xs">
                <a className={supportClass} href="tel:16826">
                  <span
                    className="material-symbols-outlined text-[16px] text-tertiary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span>Call Center</span>
                </a>
                <button
                  type="button"
                  className={supportClass}
                  onClick={() => onInfo('Live Chat')}
                >
                  <span
                    className="material-symbols-outlined text-[16px] text-tertiary"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span>Live Chat</span>
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, icon }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => onInfo(label)}
                  className="w-9 h-9 rounded-full bg-surface-subtle flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-variant transition-all"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-space-2xl pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-subtle/50 text-text-muted font-body-sm text-body-sm">
          <p>© ENTRADA 2026 - All rights reserved.</p>
          <div className="flex items-center gap-6">
            {policyLinks.map((label) => (
              <button
                key={label}
                type="button"
                className="hover:text-text-primary transition-colors"
                onClick={() => onInfo(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </ProfileFooter>
  )
}
