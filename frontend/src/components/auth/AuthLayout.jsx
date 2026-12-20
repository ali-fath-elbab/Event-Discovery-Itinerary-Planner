export default function AuthLayout({
  children,
  heroContent,
  overlayClass,
  heroMinHeight,
  contentClassName = 'flex flex-col justify-center bg-white px-6 py-6 sm:px-10 sm:py-8 lg:min-h-0 lg:overflow-y-auto lg:px-10 lg:pt-5 lg:pb-0',
}) {
  return (
    <main className="grid min-h-screen w-full grid-cols-1 overflow-hidden bg-white lg:h-screen lg:min-h-0 lg:grid-cols-2">
      <section
        className={`relative flex ${heroMinHeight} flex-col justify-between overflow-hidden bg-slate-950 px-7 py-8 text-white sm:px-10 sm:py-10 lg:min-h-screen lg:px-12`}
      >
        <img
          src={`${import.meta.env?.BASE_URL ?? "/"}assets/entrada-auth.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className={`absolute inset-0 ${overlayClass}`}></div>

        {heroContent}
      </section>

      <section className={contentClassName}>{children}</section>
    </main>
  )
}

