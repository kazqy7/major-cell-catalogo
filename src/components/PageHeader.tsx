export function PageHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: string | undefined }) {
  return (
    <section className="store-page-heading mx-auto max-w-5xl px-5 pb-6 pt-16 text-center md:pt-24">
      <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
        {icon && (
          <span
            aria-hidden="true"
            className="mr-2 inline-block size-[0.55em] bg-current align-[0.03em] md:mr-3"
            style={{ mask: `url("${icon}") center / contain no-repeat` }}
          />
        )}
        {title}
      </h1>
      {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">{subtitle}</p>}
    </section>
  );
}
