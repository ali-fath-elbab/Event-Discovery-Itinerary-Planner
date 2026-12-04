import walletLogo from '../../../../phase-2-archive/assets/IMAGES/vodafon cash.png'

export default function ProfilePayments({ defaultPayment, onDefaultChange, onMock }) {
  return (
    <section id="payment-methods"
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Instant Checkout
                </span>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    Saved Payment Methods
                </h2>
            </div>

            <span
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                <span className="material-symbols-outlined text-[14px] text-green-600" aria-hidden="true">lock</span>
                PCI-DSS Level 1 Vault
            </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div
                className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-br from-slate-100 to-slate-200/70 p-5 shadow-sm">

                <div className="flex items-start justify-between">
                    <div>
                        <span
                            className="mb-1 inline-block rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-slate-950">
                            {defaultPayment === "meeza" ? "Default Method" : "Debit Card"}
                        </span>
                        <p className="text-base font-bold text-slate-900">
                            Meeza National Debit
                        </p>
                        <p className="text-xs text-slate-500">
                            National Bank of Egypt (NBE)
                        </p>
                    </div>

                    <div
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-black tracking-widest text-slate-900 shadow-sm">
                        MEEZA
                    </div>
                </div>

                <div className="flex items-end justify-between pt-4">
                    <div>
                        <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                            •••• •••• •••• 9012
                        </p>
                        <p className="text-xs text-slate-500">
                            Exp 11/28
                        </p>
                    </div>

                    <button type="button" onClick={() => onMock("Meeza National Debit")} title="Manage Card"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">more_vert</span>
                    </button>
                </div>

            </div>

            <div
                className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 p-5 shadow-sm">

                <div className="flex items-start justify-between">
                    <div>
                        <span
                            className="mb-1 inline-block rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500 shadow-sm">
                            {defaultPayment === "mastercard" ? "Default Method" : "Credit Card"}
                        </span>
                        <p className="text-base font-bold text-slate-900">
                            CIB Titanium Mastercard
                        </p>
                        <p className="text-xs text-slate-500">
                            Commercial International Bank
                        </p>
                    </div>

                    <div className="flex h-6 w-9 items-center justify-center rounded bg-white shadow-sm">
                        <span className="material-symbols-outlined text-[20px] text-amber-500" aria-hidden="true">credit_card</span>
                    </div>
                </div>

                <div className="flex items-end justify-between pt-4">
                    <div>
                        <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                            •••• •••• •••• 5678
                        </p>
                        <p className="text-xs text-slate-500">
                            Exp 06/27
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button type="button" onClick={() => onDefaultChange(defaultPayment === "mastercard" ? "meeza" : "mastercard")}
                            className="text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900">
                            {defaultPayment === "mastercard" ? "Set Meeza Default" : "Set Default"}
                        </button>

                        <button type="button" onClick={() => onMock("CIB Titanium Mastercard")} title="Manage Card"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50">
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">more_vert</span>
                        </button>
                    </div>
                </div>

            </div>

            <div
                className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 p-5 shadow-sm">

                <div className="flex items-start justify-between">
                    <div>
                        <span
                            className="mb-1 inline-block rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                            E-Wallet Linked
                        </span>
                        <p className="text-base font-bold text-slate-900">
                            Vodafone Cash Wallet
                        </p>
                        <p className="text-xs text-slate-500">
                            Direct Mobile Billing
                        </p>
                    </div>

                    <div
                        className="flex h-12 w-12 items-center justify-center">
                        <img src={walletLogo}
                             alt="Vodafone Cash Logo"
                             className="h-12 w-12 rounded-full object-cover shadow-sm" />
                    </div>
                </div>

                <div className="flex items-end justify-between pt-4">
                    <div>
                        <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                            +20 100 123 4567
                        </p>
                        <p className="text-xs font-medium text-green-600">
                            Instant OTP Authorization
                        </p>
                    </div>

                    <button type="button" onClick={() => onMock("Vodafone Cash Wallet")} title="Wallet Options"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">more_vert</span>
                    </button>
                </div>

            </div>

            <button type="button" onClick={() => onMock("Add Payment Method")}
                className="group flex h-44 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-100 p-5 text-center transition-all hover:bg-slate-200/80">
                <div
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm transition-transform group-hover:scale-110">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
                </div>

                <span className="text-base font-bold text-slate-900">
                    Add Payment Method
                </span>

                <span className="max-w-[210px] text-xs text-slate-500">
                    Support for Meeza, Visa, Mastercard, Fawry Pay &amp; Apple Pay
                </span>
            </button>

        </div>

    </section>
  )
}
