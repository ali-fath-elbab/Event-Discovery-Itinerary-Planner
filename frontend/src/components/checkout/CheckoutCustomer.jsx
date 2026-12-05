import CheckoutError from './CheckoutError.jsx'

export default function CheckoutCustomer({ field, errors }) {
  return (
    <div className="p-space-lg bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.04)] flex flex-col gap-space-md">
      <div className="flex items-center justify-between pb-2 border-b-0">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-primary-container text-text-primary font-bold text-center leading-6 text-[12px]">
            1
          </span>
          <h2 className="font-headline-md text-headline-md text-text-primary">
            Customer Information
          </h2>
        </div>
        <span className="font-label-sm text-label-sm text-text-muted tracking-wide uppercase">
          All Fields Required
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            className="font-label-md text-label-md text-text-primary"
            htmlFor="fullName"
          >
            Full Name (First &amp; Last)
          </label>
          <div className="relative">
            <span
              className="material-symbols-outlined absolute left-3.5 top-3 text-[18px] text-text-muted"
              aria-hidden="true"
            >
              badge
            </span>
            <input
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-subtle focus:bg-surface-card text-text-primary font-body-md text-body-md outline-none transition-all placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
              id="fullName"
              placeholder="e.g. Tarek Omar El-Sayed"
              type="text"
              {...field('fullName')}
              autoComplete="name"
            />
          </div>
          <CheckoutError name="fullName" errors={errors} />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            className="font-label-md text-label-md text-text-primary flex items-center justify-between"
            htmlFor="email"
          >
            <span>Email Address</span>
            <span className="font-body-sm text-body-sm text-text-muted font-normal">
              Where e-tickets are issued
            </span>
          </label>
          <div className="relative">
            <span
              className="material-symbols-outlined absolute left-3.5 top-3 text-[18px] text-text-muted"
              aria-hidden="true"
            >
              mail
            </span>
            <input
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-subtle focus:bg-surface-card text-text-primary font-body-md text-body-md outline-none transition-all placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
              id="email"
              placeholder="name@example.com"
              type="email"
              {...field('email')}
              autoComplete="email"
            />
          </div>
          <CheckoutError name="email" errors={errors} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="font-label-md text-label-md text-text-primary"
            htmlFor="phone"
          >
            Mobile Number (Egypt +20)
          </label>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-3 py-2.5 bg-surface-subtle rounded-xl text-text-primary font-label-md text-label-md select-none">
              <span className="text-[14px]">🇪🇬</span>
              <span>+20</span>
            </div>
            <input
              className="min-w-0 flex-1 px-4 py-2.5 rounded-xl bg-surface-subtle focus:bg-surface-card text-text-primary font-body-md text-body-md outline-none transition-all placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
              id="phone"
              placeholder="10 1234 5678"
              type="tel"
              {...field('phone')}
              autoComplete="tel-national"
            />
          </div>
          <CheckoutError name="phone" errors={errors} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="font-label-md text-label-md text-text-primary flex items-center justify-between"
            htmlFor="nationalId"
          >
            <span>National ID / Passport</span>
            <span className="font-body-sm text-body-sm text-status-available font-normal">
              Teatro 90 Entry
            </span>
          </label>
          <div className="relative">
            <span
              className="material-symbols-outlined absolute left-3.5 top-3 text-[18px] text-text-muted"
              aria-hidden="true"
            >
              verified_user
            </span>
            <input
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-subtle focus:bg-surface-card text-text-primary font-body-md text-body-md outline-none transition-all placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
              id="nationalId"
              placeholder="14-digit Egyptian ID"
              type="text"
              {...field('nationalId')}
              autoComplete="off"
            />
          </div>
          <CheckoutError name="nationalId" errors={errors} />
        </div>
      </div>
    </div>
  )
}
