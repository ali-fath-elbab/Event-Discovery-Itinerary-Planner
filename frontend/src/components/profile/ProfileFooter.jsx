import { Link } from 'react-router-dom'

export default function ProfileFooter({
  onMock,
  children,
  className = 'w-full border-t border-gray-100 bg-white pt-16 pb-12 mt-16 text-xs text-gray-500',
}) {
  return (
    <footer id="footer-section" className={className}>
      {children ?? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-100">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-slate-950 font-black shadow-xs">
                  <i className="fa-solid fa-ticket text-sm" aria-hidden="true" />
                </div>
                <span className="text-lg font-extrabold tracking-tight text-slate-950">
                  ENTRADA
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                Your premier ticketing destination for live concerts, theater,
                sports, and cultural entertainment.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase">
                Tickets on Sale
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/events" className="hover:text-slate-950 transition">
                    All Tickets on Sale
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-slate-950 transition">
                    Hot Events
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase">
                Company
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('About Us')}
                    className="hover:text-slate-950 transition"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('Contact Us')}
                    className="hover:text-slate-950 transition"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('Careers')}
                    className="hover:text-slate-950 transition"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('Policies')}
                    className="hover:text-slate-950 transition"
                  >
                    Policies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('Privacy Policy')}
                    className="hover:text-slate-950 transition"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onMock?.('FAQs')}
                    className="hover:text-slate-950 transition"
                  >
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-gray-50/80 border border-gray-100">
                <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase mb-1">
                  Need some help?
                </h4>
                <p className="text-xs text-gray-500 mb-4">
                  Contact our team anytime for dedicated ticket assistance.
                </p>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <a
                    href="tel:16826"
                    className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-slate-800 font-semibold text-xs flex items-center gap-2 shadow-2xs transition"
                  >
                    <i
                      className="fa-solid fa-phone text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>Call Center</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onMock?.('Live Chat')}
                    className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-slate-800 font-semibold text-xs flex items-center gap-2 shadow-2xs transition"
                  >
                    <i
                      className="fa-solid fa-comments text-amber-600"
                      aria-hidden="true"
                    />
                    <span>Live Chat</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-200/60">
                  <button
                    type="button"
                    onClick={() => onMock?.('Website')}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition"
                    aria-label="Website"
                  >
                    <i className="fa-solid fa-globe text-xs" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMock?.('Instagram')}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition"
                    aria-label="Instagram"
                  >
                    <i
                      className="fa-brands fa-instagram text-xs"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMock?.('TikTok')}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition"
                    aria-label="TikTok"
                  >
                    <i className="fa-brands fa-tiktok text-xs" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMock?.('Facebook')}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition"
                    aria-label="Facebook"
                  >
                    <i
                      className="fa-brands fa-facebook text-xs"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>© ENTRADA 2026 - All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onMock?.('Privacy')}
                className="hover:text-slate-700 transition"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => onMock?.('Terms')}
                className="hover:text-slate-700 transition"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => onMock?.('Support')}
                className="hover:text-slate-700 transition"
              >
                Support
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
