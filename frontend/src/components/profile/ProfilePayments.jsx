import walletLogo from '../../../../phase-2-archive/assets/IMAGES/vodafon cash.png'

export default function ProfilePayments({ defaultPayment, onDefaultChange, methods, onAdd, onEdit, onRemove }) {
  const meeza = methods.find(({ id }) => id === 'meeza')
  const mastercard = methods.find(({ id }) => id === 'mastercard')
  const vodafone = methods.find(({ id }) => id === 'vodafone')
  const addedMethods = methods.filter(({ id }) => !['meeza', 'mastercard', 'vodafone'].includes(id))
  const alternativeDefault = methods.find(({ id }) => id !== 'mastercard')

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

            {meeza && (
                <div
                    className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-br from-slate-100 to-slate-200/70 p-5 shadow-sm">

                    <div className="flex items-start justify-between">
                        <div>
                            <span
                                className="mb-1 inline-block rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-slate-950">
                                {defaultPayment === "meeza" ? "Default Method" : "Debit Card"}
                            </span>
                            <p className="text-base font-bold text-slate-900">
                                {meeza.displayName}
                            </p>
                            <p className="text-xs text-slate-500">
                                {meeza.provider === "Meeza" ? "National Bank of Egypt (NBE)" : meeza.provider}
                            </p>
                        </div>

                        <div
                            className="rounded-lg bg-white px-2.5 py-1 text-xs font-black tracking-widest text-slate-900 shadow-sm">
                            {meeza.provider.toUpperCase()}
                        </div>
                    </div>

                    <div className="flex items-end justify-between pt-4">
                        <div>
                            <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                                •••• •••• •••• {meeza.lastFour}
                            </p>
                            <p className="text-xs text-slate-500">
                                Exp 11/28
                            </p>
                        </div>

                        <PaymentMethodMenu method={meeza} onEdit={onEdit} onRemove={onRemove} />
                    </div>

                </div>
            )}

            {mastercard && (
                <div
                    className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 p-5 shadow-sm">

                    <div className="flex items-start justify-between">
                        <div>
                            <span
                                className="mb-1 inline-block rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500 shadow-sm">
                                {defaultPayment === "mastercard" ? "Default Method" : "Credit Card"}
                            </span>
                            <p className="text-base font-bold text-slate-900">
                                {mastercard.displayName}
                            </p>
                            <p className="text-xs text-slate-500">
                                {mastercard.provider === "Mastercard" ? "Commercial International Bank" : mastercard.provider}
                            </p>
                        </div>

                        <div className="flex h-6 w-9 items-center justify-center rounded bg-white shadow-sm">
                            <span className="material-symbols-outlined text-[20px] text-amber-500" aria-hidden="true">credit_card</span>
                        </div>
                    </div>

                    <div className="flex items-end justify-between pt-4">
                        <div>
                            <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                                •••• •••• •••• {mastercard.lastFour}
                            </p>
                            <p className="text-xs text-slate-500">
                                Exp 06/27
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            {(defaultPayment !== "mastercard" || alternativeDefault) && <button type="button" onClick={() => onDefaultChange(defaultPayment === "mastercard" ? alternativeDefault.id : "mastercard")}
                                className="text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900">
                                {defaultPayment === "mastercard" ? "Set " + alternativeDefault.provider + " Default" : "Set Default"}
                            </button>}

                            <PaymentMethodMenu method={mastercard} onEdit={onEdit} onRemove={onRemove} />
                        </div>
                    </div>

                </div>
            )}

            {vodafone && (
                <div
                    className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 p-5 shadow-sm">

                    <div className="flex items-start justify-between">
                        <div>
                            <span
                                className="mb-1 inline-block rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                                {defaultPayment === "vodafone" ? "Default Method" : "E-Wallet Linked"}
                            </span>
                            <p className="text-base font-bold text-slate-900">
                                {vodafone.displayName}
                            </p>
                            <p className="text-xs text-slate-500">
                                {vodafone.provider === "Vodafone Cash" ? "Direct Mobile Billing" : vodafone.provider}
                            </p>
                        </div>

                        <div
                            className="flex h-12 w-12 items-center justify-center">
                            {vodafone.provider === "Vodafone Cash" ? <img src={walletLogo}
                                 alt="Vodafone Cash Logo"
                                 className="h-12 w-12 rounded-full object-cover shadow-sm" /> : <span className="material-symbols-outlined text-[22px] text-slate-700" aria-hidden="true">account_balance_wallet</span>}
                        </div>
                    </div>

                    <div className="flex items-end justify-between pt-4">
                        <div>
                            <p className="font-mono text-[15px] font-bold tracking-wider text-slate-900">
                                •••• {vodafone.lastFour}
                            </p>
                            <p className="text-xs font-medium text-green-600">
                                Instant OTP Authorization
                            </p>
                        </div>

                        <PaymentMethodMenu method={vodafone} onEdit={onEdit} onRemove={onRemove} />
                    </div>

                </div>
            )}

            {addedMethods.map((method) => (
                <SavedMethod key={method.id} method={method} isDefault={method.id === defaultPayment} onEdit={onEdit} onRemove={onRemove} />
            ))}

            <button type="button" onClick={onAdd}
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

function SavedMethod({ method, isDefault, onEdit, onRemove }) {
  const isWallet = method.type === 'wallet'

  return (
    <div className="relative flex min-h-44 flex-col justify-between gap-4 rounded-2xl border border-slate-200/60 bg-slate-100 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="mb-1 inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-500 shadow-sm">
            {isDefault ? 'Default Method' : isWallet ? 'E-Wallet Linked' : 'Card'}
          </span>
          <h3 className="font-extrabold text-slate-900 wrap-anywhere">{method.displayName}</h3>
          <p className="text-xs text-slate-500">{method.provider}</p>
        </div>
        <span aria-hidden="true" className="material-symbols-outlined rounded-lg bg-white p-2 text-[22px] text-slate-700 shadow-sm">
          {isWallet ? 'account_balance_wallet' : 'credit_card'}
        </span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <p className="font-mono text-sm font-bold tracking-widest text-slate-800">
          {isWallet ? '•••• ' : '•••• •••• •••• '}{method.lastFour}
        </p>
        <PaymentMethodMenu method={method} onEdit={onEdit} onRemove={onRemove} />
      </div>
    </div>
  )
}


function PaymentMethodMenu({ method, onEdit, onRemove }) {
  function selectAction(event, action) {
    const menu = event.currentTarget.closest('details')
    menu.open = false
    menu.querySelector('summary').focus()
    action(method)
  }

  return (
    <details
      className="relative shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false
          event.currentTarget.querySelector('summary').focus()
        }
      }}
    >
      <summary
        aria-label={'Manage ' + method.displayName}
        className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50 [&::-webkit-details-marker]:hidden"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">more_vert</span>
      </summary>
      <div className="absolute right-0 bottom-full z-10 mb-2 min-w-24 rounded-xl border border-slate-200 bg-white p-1 shadow-md">
        <button
          type="button"
          className="w-full rounded-lg px-3 py-1.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-100"
          onClick={(event) => selectAction(event, onEdit)}
        >
          Edit
        </button>
        <button
          type="button"
          className="w-full rounded-lg px-3 py-1.5 text-left text-sm font-semibold text-red-700 hover:bg-red-50"
          onClick={(event) => selectAction(event, onRemove)}
        >
          Remove
        </button>
      </div>
    </details>
  )
}
