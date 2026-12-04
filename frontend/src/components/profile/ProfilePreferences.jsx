import ProfileToggle from './ProfileToggle.jsx'

export default function ProfilePreferences({ preferences, onChange }) {
  return (
    <section id="notifications"
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Dispatch Preferences
            </span>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Booking Notifications
            </h2>
        </div>

        <div className="space-y-4">

            <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-slate-900">
                            Instant WhatsApp QR Dispatch
                        </span>
                        <span
                            className="rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-700">
                            FASTEST
                        </span>
                    </div>
                    <p className="text-xs text-slate-500">
                        Receive encrypted entry barcodes straight to WhatsApp right after payment.
                    </p>
                </div>

                <ProfileToggle label="Instant WhatsApp QR Dispatch" checked={preferences.whatsapp} onChange={(checked) => onChange("whatsapp", checked)} />
            </div>

            <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                    <span className="text-sm font-semibold text-slate-900">
                        SMS Day-of-Show Reminders
                    </span>
                    <p className="text-xs text-slate-500">
                        Gate opening alerts, traffic updates &amp; parking zone navigations.
                    </p>
                </div>

                <ProfileToggle label="SMS Day-of-Show Reminders" checked={preferences.sms} onChange={(checked) => onChange("sms", checked)} />
            </div>

            <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                    <span className="text-sm font-semibold text-slate-900">
                        Early Bird Concert Alerts
                    </span>
                    <p className="text-xs text-slate-500">
                        48-hour headstart on sold-out concerts in Greater Cairo.
                    </p>
                </div>

                <ProfileToggle label="Early Bird Concert Alerts" checked={preferences.earlyBird} onChange={(checked) => onChange("earlyBird", checked)} />
            </div>

            <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                    <span className="text-sm font-semibold text-slate-900">
                        ENTRADA Weekend Curator
                    </span>
                    <p className="text-xs text-slate-500">
                        Weekly digest of underground nightlife, galleries, and comedy.
                    </p>
                </div>

                <ProfileToggle label="ENTRADA Weekend Curator" checked={preferences.weekend} onChange={(checked) => onChange("weekend", checked)} />
            </div>

        </div>

    </section>
  )
}
