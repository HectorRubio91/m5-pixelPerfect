import { useEffect, useState } from 'react'

const features = [
  {
    number: '01',
    title: 'Cancelación activa de ruido',
    description:
      'Reduce el ruido exterior para que puedas concentrarte en lo que estás escuchando.',
    detail: 'AISLAMIENTO INTELIGENTE',
    style: 'bg-sonar-lavender dark:bg-[#302744]',
  },
  {
    number: '02',
    title: 'Hasta 40 horas de autonomía',
    description:
      'Disfruta de tu música durante más tiempo sin preocuparte constantemente por la batería.',
    detail: 'BATERÍA DE LARGA DURACIÓN',
    style: 'bg-white dark:bg-[#24202e]',
  },
  {
    number: '03',
    title: 'Audio espacial',
    description:
      'Un sonido envolvente que aporta profundidad y amplitud a cada escucha.',
    detail: 'SONIDO ENVOLVENTE',
    style: 'bg-sonar-lavender dark:bg-[#302744]',
  },
]

const specifications = [
  ['Conectividad', 'Bluetooth 5.3'],
  ['Autonomía', 'Hasta 40 horas'],
  ['Tecnología de sonido', 'Audio espacial'],
  ['Cancelación de ruido', 'Activa'],
  ['Diseño', 'Circumaural inalámbrico'],
  ['Precio', '249 €'],
]

export default function App() {
  const [theme, setTheme] = useState('system')
  const [systemDark, setSystemDark] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const updateSystemTheme = () => {
      setSystemDark(mediaQuery.matches)
    }

    updateSystemTheme()

    mediaQuery.addEventListener('change', updateSystemTheme)

    return () => {
      mediaQuery.removeEventListener('change', updateSystemTheme)
    }
  }, [])

  const isDark =
    theme === 'dark' ||
    (theme === 'system' && systemDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  function toggleTheme() {
    setTheme(isDark ? 'light' : 'dark')
  }

  function useSystemTheme() {
    setTheme('system')
  }

  return (
    <div className="min-h-screen overflow-hidden bg-sonar-background text-sonar-text transition-colors duration-300 dark:bg-[#191621] dark:text-white">

      {/* CABECERA */}
      <header className="relative z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10 lg:px-16">

          {/* LOGOTIPO DECORATIVO */}
          <span
            className="text-2xl font-extrabold tracking-[-0.08em]"
            aria-label="SONAR"
          >
            SONAR<span className="text-sonar-purple">.</span>
          </span>

          {/* NAVEGACIÓN DECORATIVA */}
          <div className="hidden items-center gap-8 text-sm font-medium text-sonar-muted dark:text-gray-300 md:flex">
            <span className="transition-colors hover:text-sonar-purple">
              Productos
            </span>

            <span className="transition-colors hover:text-sonar-purple">
              La marca
            </span>

            <span className="transition-colors hover:text-sonar-purple">
              Contacto
            </span>
          </div>

          {/* CONTROLES DEL TEMA */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sonar-border text-lg transition-colors hover:bg-sonar-lavender dark:border-gray-700 dark:hover:bg-[#302744]"
              aria-label={
                isDark
                  ? 'Activar modo claro'
                  : 'Activar modo oscuro'
              }
              title={
                isDark
                  ? 'Activar modo claro'
                  : 'Activar modo oscuro'
              }
            >
              {isDark ? '☀' : '◐'}
            </button>

            <button
              onClick={useSystemTheme}
              className="hidden text-xs text-sonar-muted underline-offset-4 hover:underline dark:text-gray-400 sm:block"
              title="Usar el tema del dispositivo"
            >
              Automático
            </button>
          </div>
        </nav>

        {/* FRANJA DE BÚSQUEDA DECORATIVA */}
        <div className="bg-sonar-surface-soft px-5 py-4 dark:bg-[#211d2b] md:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl justify-end">
            <div className="relative z-30 w-full max-w-xs translate-y-8">
              <div
                className="w-full rounded-full border border-sonar-border bg-white px-5 py-3 text-sm text-sonar-muted shadow-sm dark:border-gray-700 dark:bg-[#302b3a] dark:text-gray-400"
              >
                Buscar...
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>

        {/* PORTADA */}
        <section
          id="inicio"
          className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:px-10 md:pb-28 md:pt-24 lg:gap-20 lg:px-16"
        >
          {/* TEXTO */}
          <div className="animate-fade-up order-2 md:order-1">

            <span className="mb-6 inline-flex rounded-full bg-sonar-lavender px-4 py-2 text-xs font-bold tracking-[0.16em] text-sonar-purple dark:bg-[#302744]">
              NUEVO LANZAMIENTO
            </span>

            <h1 className="max-w-xl text-5xl font-extrabold leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              SONAR
              <span className="block text-sonar-purple">
                ONE.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-sonar-muted dark:text-gray-300 md:text-lg">
              Auriculares inalámbricos con cancelación activa de ruido,
              sonido de alta fidelidad y hasta 40 horas de autonomía.
            </p>

            {/* BOTÓN DECORATIVO */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <span
                className="rounded-full bg-sonar-purple px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-500/20"
              >
                Descubrir el producto
              </span>

              <span className="text-xl font-bold tracking-tight">
                249 €
              </span>
            </div>

            {/* DATOS DESTACADOS */}
            <div className="mt-12 flex items-center gap-8 border-t border-sonar-border pt-7 dark:border-gray-700">
              <div>
                <p className="text-2xl font-bold">
                  40 h
                </p>

                <p className="mt-1 text-xs text-sonar-muted dark:text-gray-400">
                  Autonomía
                </p>
              </div>

              <div className="h-10 w-px bg-sonar-border dark:bg-gray-700" />

              <div>
                <p className="text-2xl font-bold">
                  5.3
                </p>

                <p className="mt-1 text-xs text-sonar-muted dark:text-gray-400">
                  Bluetooth
                </p>
              </div>
            </div>
          </div>

          {/* IMAGEN DEL PRODUCTO */}
          <div className="animate-fade-up order-1 md:order-2">
            <div className="relative mx-auto flex aspect-square w-full max-w-xl items-center justify-center rounded-[2rem] bg-sonar-lavender p-7 dark:bg-[#302744] md:rounded-[3rem] md:p-12">

              <div className="absolute left-7 top-7 text-xs font-semibold tracking-[0.2em] text-sonar-purple/70 dark:text-purple-200">
                SONAR / 001
              </div>

              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85"
                alt="Auriculares de diadema SONAR ONE"
                className="relative z-10 h-full w-full rounded-[1.5rem] object-cover shadow-product mix-blend-multiply dark:mix-blend-normal"
              />

              <div className="absolute bottom-7 right-7 text-xs font-semibold tracking-[0.2em] text-sonar-purple dark:text-purple-200">
                SONAR ONE
              </div>
            </div>
          </div>
        </section>

        {/* CARACTERÍSTICAS */}
        <section
          id="caracteristicas"
          className="bg-sonar-surface px-5 py-20 dark:bg-[#211d2b] md:px-10 md:py-28 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 max-w-2xl md:mb-16">
              <p className="text-xs font-bold tracking-[0.2em] text-sonar-purple">
                CARACTERÍSTICAS
              </p>

              <h2 className="mt-5 text-3xl font-bold tracking-[-0.05em] sm:text-4xl md:text-5xl">
                Tecnología pensada para escuchar mejor.
              </h2>
            </div>

            {/* TRES TARJETAS */}
            <div className="grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.number}
                  className={`${feature.style} group flex min-h-80 flex-col justify-between rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-2 md:min-h-96 md:p-9`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-sm font-bold text-sonar-purple">
                      {feature.number}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-sonar-purple/20 text-xl text-sonar-purple transition group-hover:rotate-12">
                      +
                    </span>
                  </div>

                  <div>
                    <p className="mb-4 text-[10px] font-bold tracking-[0.18em] text-sonar-purple">
                      {feature.detail}
                    </p>

                    <h3 className="max-w-xs text-2xl font-bold leading-tight tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-sonar-muted dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DISEÑO */}
        <section
          id="diseno"
          className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28 lg:gap-20 lg:px-16"
        >
          {/* FOTOGRAFÍA */}
          <div className="overflow-hidden rounded-[2rem] bg-sonar-lavender dark:bg-[#302744]">
            <img
              src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=85"
              alt="Detalle de unos auriculares inalámbricos"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* INFORMACIÓN */}
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-sonar-purple">
              DISEÑO Y COMODIDAD
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-[-0.05em] sm:text-5xl">
              Diseñados para acompañarte durante horas.
            </h2>

            <p className="mt-7 text-base leading-8 text-sonar-muted dark:text-gray-300">
              SONAR ONE combina una estructura circumaural,
              almohadillas acolchadas y un acabado morado.
              Su diseño está pensado para ofrecer comodidad
              durante largas sesiones de escucha.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-center gap-4 border-b border-sonar-border pb-5 dark:border-gray-700">
                <span className="h-3 w-3 rounded-full bg-sonar-purple" />

                <span className="text-sm font-semibold">
                  Acabado morado
                </span>
              </div>

              <div className="flex items-center gap-4 border-b border-sonar-border pb-5 dark:border-gray-700">
                <span className="h-3 w-3 rounded-full bg-sonar-purple" />

                <span className="text-sm font-semibold">
                  Almohadillas acolchadas
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-3 w-3 rounded-full bg-sonar-purple" />

                <span className="text-sm font-semibold">
                  Diseño circumaural
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ESPECIFICACIONES */}
        <section className="bg-sonar-surface px-5 py-20 dark:bg-[#211d2b] md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-20">

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-sonar-purple">
                DATOS DEL PRODUCTO
              </p>

              <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
                Especificaciones técnicas.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-sonar-muted dark:text-gray-300">
                Consulta las características técnicas de SONAR ONE
                y conoce los datos principales del producto.
              </p>
            </div>

            <dl className="divide-y divide-sonar-border dark:divide-gray-700">
              {specifications.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-center justify-between gap-3 py-5"
                >
                  <dt className="text-sm text-sonar-muted dark:text-gray-400">
                    {label}
                  </dt>

                  <dd className="text-sm font-semibold">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CIERRE */}
        <section className="px-5 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sonar-purple px-7 py-16 text-center text-white md:rounded-[3rem] md:px-16 md:py-24">

            <p className="text-xs font-bold tracking-[0.2em] text-white/70">
              SONAR ONE
            </p>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-0.06em] sm:text-5xl md:text-7xl">
              Tu mundo. Tu sonido. SONAR ONE.
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/80 md:text-base">
              Descubre unos auriculares diseñados para acompañar
              cada momento de escucha.
            </p>

            {/* BOTÓN DECORATIVO */}
            <span
              className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-sonar-purple"
            >
              Volver al producto
            </span>
          </div>
        </section>
      </main>

      {/* PIE DE PÁGINA */}
      <footer
        id="contacto"
        className="border-t border-sonar-border px-5 py-9 dark:border-gray-700"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">

          {/* LOGOTIPO DECORATIVO */}
          <span className="text-2xl font-extrabold tracking-[-0.08em]">
            SONAR<span className="text-sonar-purple">.</span>
          </span>

          <p className="text-xs text-sonar-muted dark:text-gray-400">
            © 2026 SONAR. Proyecto ficticio de diseño web.
          </p>

          {/* ENLACES DECORATIVOS */}
          <div className="flex gap-6 text-xs text-sonar-muted dark:text-gray-400">
            <span>
              Inicio
            </span>

            <span>
              Productos
            </span>

            <span>
              Diseño
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}