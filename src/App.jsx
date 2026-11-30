import { useEffect, useState } from 'react'

const features = [
  {
    number: '01',
    title: 'Cancelación activa de ruido',
    description:
      'Reduce el ruido exterior para que puedas concentrarte en lo que estás escuchando.',
    detail: 'AISLAMIENTO INTELIGENTE',
    style: 'bg-sonar-lavender dark:bg-sonar-dark-surface-soft',
  },
  {
    number: '02',
    title: 'Hasta 40 horas de autonomía',
    description:
      'Disfruta de tu música durante más tiempo sin preocuparte constantemente por la batería.',
    detail: 'BATERÍA DE LARGA DURACIÓN',
    style: 'bg-sonar-surface dark:bg-sonar-dark-card',
  },
  {
    number: '03',
    title: 'Audio espacial',
    description:
      'Un sonido envolvente que aporta profundidad y amplitud a cada escucha.',
    detail: 'SONIDO ENVOLVENTE',
    style: 'bg-sonar-lavender dark:bg-sonar-dark-surface-soft',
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

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('sonar-theme')

    if (
      savedTheme === 'light' ||
      savedTheme === 'dark' ||
      savedTheme === 'system'
    ) {
      return savedTheme
    }
  } catch {
    
  }

  return 'system'
}

function ThemeSelector({ theme, setTheme, isDark }) {
  return (
    <div
      className="flex items-center gap-1 rounded-full border border-sonar-border bg-sonar-surface p-1 dark:border-sonar-dark-border dark:bg-sonar-dark-surface"
      aria-label="Selector de tema"
    >
      <button
        type="button"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={
          isDark
            ? 'Cambiar a modo claro'
            : 'Cambiar a modo oscuro'
        }
        title={
          isDark
            ? 'Cambiar a modo claro'
            : 'Cambiar a modo oscuro'
        }
        className="flex h-9 w-9 items-center justify-center rounded-full text-sonar-text transition-colors hover:bg-sonar-surface-soft dark:text-sonar-dark-text dark:hover:bg-sonar-dark-surface-soft"
      >
        {isDark ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12Z" />
          </svg>
        )}
      </button>

      <button
        type="button"
        onClick={() => setTheme('system')}
        aria-pressed={theme === 'system'}
        className={`rounded-full px-3 py-2 text-xs font-medium transition-colors ${
          theme === 'system'
            ? 'bg-sonar-purple text-white'
            : 'text-sonar-muted hover:bg-sonar-surface-soft dark:text-sonar-dark-muted dark:hover:bg-sonar-dark-surface-soft'
        }`}
      >
        Automático
      </button>
    </div>
  )
}

function Header({ theme, setTheme, isDark }) {
  return (
    <header className="relative z-20 border-b border-sonar-border bg-sonar-surface dark:border-sonar-dark-border dark:bg-sonar-dark-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <span className="shrink-0 text-xl font-bold tracking-[0.18em] text-sonar-text dark:text-sonar-dark-text sm:text-2xl">
          SONAR<span className="text-sonar-purple">.</span>
        </span>

        <nav className="hidden items-center gap-7 lg:flex">
          <span className="text-sm text-sonar-muted transition-colors hover:text-sonar-purple dark:text-sonar-dark-muted">
            Productos
          </span>

          <span className="text-sm text-sonar-muted transition-colors hover:text-sonar-purple dark:text-sonar-dark-muted">
            La marca
          </span>

          <span className="text-sm text-sonar-muted transition-colors hover:text-sonar-purple dark:text-sonar-dark-muted">
            Contacto
          </span>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSelector
            theme={theme}
            setTheme={setTheme}
            isDark={isDark}
          />
        </div>
      </div>

      {}
      <nav className="flex items-center justify-center gap-5 border-t border-sonar-border px-4 py-3 lg:hidden dark:border-sonar-dark-border sm:gap-8">
        <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted sm:text-sm">
          Productos
        </span>

        <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted sm:text-sm">
          La marca
        </span>

        <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted sm:text-sm">
          Contacto
        </span>
      </nav>
    </header>
  )
}

function SearchStrip() {
  return (
    <section className="relative z-10 bg-sonar-lavender dark:bg-sonar-dark-surface-soft">
      <div className="mx-auto flex max-w-7xl justify-end px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative flex w-full max-w-xs translate-y-1/2 items-center gap-3 rounded-full border border-sonar-border bg-sonar-surface px-4 py-3 shadow-product dark:border-sonar-dark-border dark:bg-sonar-dark-surface sm:max-w-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="h-4 w-4 shrink-0 text-sonar-muted dark:text-sonar-dark-muted"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>

          <span className="text-sm text-sonar-muted dark:text-sonar-dark-muted">
            Buscar
          </span>
        </div>
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section className="relative bg-sonar-background dark:bg-sonar-dark-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:pb-28 lg:pt-24 xl:gap-20 xl:px-16">
        <div className="order-2 animate-fade-up lg:order-1">
          <p className="mb-5 text-xs font-medium tracking-[0.24em] text-sonar-purple sm:text-sm">
            SONAR / 001
          </p>

          <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-sonar-text sm:text-5xl md:text-6xl xl:text-7xl dark:text-sonar-dark-text">
            Tu mundo.
            <br />
            Tu sonido.
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-sonar-muted sm:text-lg sm:leading-8 dark:text-sonar-dark-muted">
            Una nueva forma de escuchar. SONAR ONE combina
            sonido envolvente, comodidad y diseño para
            acompañarte en cada momento.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-sonar-purple px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-sonar-purple-dark sm:px-7">
              Descubrir el producto
              <span aria-hidden="true">↗</span>
            </span>

            <span className="text-lg font-medium text-sonar-text dark:text-sonar-dark-text">
              249 €
            </span>
          </div>
        </div>

        <div className="order-1 animate-fade-up-delayed lg:order-2">
          <div className="relative mx-auto flex aspect-square max-w-xl items-center justify-center overflow-hidden rounded-[2rem] bg-sonar-lavender dark:bg-sonar-dark-surface-soft sm:rounded-[2.5rem] lg:rounded-[3rem]">
            <div className="absolute inset-5 rounded-full border border-sonar-purple/10 sm:inset-8" />

            <div className="absolute inset-10 rounded-full border border-sonar-purple/10 sm:inset-14" />

            <img
              src="/images/mainAuriculares.png"
              alt="Auriculares inalámbricos SONAR ONE en color violeta"
              className="relative z-10 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute bottom-5 left-5 z-20 rounded-full border border-white/30 bg-white/70 px-4 py-2 text-[10px] tracking-[0.2em] text-sonar-text backdrop-blur-md sm:bottom-8 sm:left-8 sm:text-xs">
              SONAR ONE
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="bg-sonar-surface py-16 dark:bg-sonar-dark-surface sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-sonar-purple">
              DISEÑADOS PARA ESCUCHAR
            </p>

            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-sonar-text sm:text-4xl lg:text-5xl dark:text-sonar-dark-text">
              Todo lo que necesitas.
              <br className="hidden sm:block" />
              Nada que te distraiga.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-sonar-muted sm:text-base dark:text-sonar-dark-muted">
            Tecnología pensada para que cada escucha
            sea una experiencia más personal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-7">
          {features.map((feature, index) => (
            <article
              key={feature.number}
              className={`${feature.style} group flex min-h-[280px] flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[320px] sm:p-8 lg:min-h-[360px] xl:p-10`}
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium text-sonar-purple">
                  {feature.number}
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sonar-purple/20 text-sonar-purple transition-transform duration-300 group-hover:rotate-45">
                  ↗
                </span>
              </div>

              <div className="mt-10">
                <p className="mb-3 text-[10px] font-medium tracking-[0.18em] text-sonar-purple sm:text-xs">
                  {feature.detail}
                </p>

                <h3 className="max-w-sm text-2xl font-semibold leading-tight tracking-tight text-sonar-text sm:text-3xl dark:text-sonar-dark-text">
                  {feature.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-sonar-muted dark:text-sonar-dark-muted">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DesignSection() {
  return (
    <section className="bg-sonar-background py-16 dark:bg-sonar-dark-background sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:gap-16 xl:px-16">
        <div className="relative lg:col-span-7">
          <div className="overflow-hidden rounded-3xl bg-sonar-surface-soft dark:bg-sonar-dark-surface-soft sm:rounded-[2.5rem]">
            <img
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85"
              alt="Detalle del diseño de los auriculares"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <span className="absolute bottom-4 left-4 rounded-full bg-sonar-surface/90 px-4 py-2 text-xs tracking-wider text-sonar-text backdrop-blur sm:bottom-6 sm:left-6 dark:bg-sonar-dark-surface/90 dark:text-sonar-dark-text">
            DISEÑO / 001
          </span>
        </div>

        <div className="lg:col-span-5 lg:pl-4 xl:pl-8">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-sonar-purple">
            FORMA Y FUNCIÓN
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-sonar-text sm:text-4xl xl:text-5xl dark:text-sonar-dark-text">
            Diseñados para estar contigo.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-7 text-sonar-muted dark:text-sonar-dark-muted">
            Una silueta limpia, materiales cuidadosamente
            seleccionados y una estructura pensada para
            acompañarte durante horas.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-6 text-sonar-muted dark:text-sonar-dark-muted">
            Cada elemento de SONAR ONE combina comodidad
            y estética. Una forma reconocible que se adapta
            a tu día a día.
          </p>
        </div>
      </div>
    </section>
  )
}

function Specifications() {
  return (
    <section className="bg-sonar-surface py-16 dark:bg-sonar-dark-surface sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 xl:px-16">
        <div>
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-sonar-purple">
            SONAR ONE / DETAILS
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-sonar-text sm:text-4xl lg:text-5xl dark:text-sonar-dark-text">
            Tecnología.
            <br />
            Sin complicaciones.
          </h2>

          <p className="mt-5 max-w-md text-base leading-7 text-sonar-muted dark:text-sonar-dark-muted">
            Todo lo que necesitas saber sobre SONAR ONE,
            en un solo lugar.
          </p>
        </div>

        <dl className="divide-y divide-sonar-border dark:divide-sonar-dark-border">
          {specifications.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <dt className="text-sm text-sonar-muted dark:text-sonar-dark-muted">
                {label}
              </dt>

              <dd className="text-sm font-medium text-sonar-text sm:text-right dark:text-sonar-dark-text">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function ClosingSection() {
  return (
    <section className="overflow-hidden bg-sonar-lavender dark:bg-sonar-dark-surface-soft">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        <div className="relative">
          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full border border-sonar-purple/10 sm:-right-16 sm:h-72 sm:w-72 lg:h-96 lg:w-96" />

          <div className="absolute -right-5 -top-14 h-36 w-36 rounded-full border border-sonar-purple/10 sm:-right-8 sm:h-56 sm:w-56 lg:h-72 lg:w-72" />

          <div className="relative z-10">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-sonar-purple">
              SONAR / ONE
            </p>

            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-sonar-text sm:text-5xl md:text-6xl lg:text-7xl dark:text-sonar-dark-text">
              Tu mundo.
              <br />
              Tu sonido.
              <br />
              <span className="text-sonar-purple">SONAR ONE.</span>
            </h2>

            <span className="mt-8 inline-flex items-center gap-3 rounded-full border border-sonar-purple/30 px-6 py-3 text-sm font-medium text-sonar-text transition-colors hover:bg-sonar-purple hover:text-white dark:text-sonar-dark-text sm:mt-10">
              Volver al producto
              <span aria-hidden="true">↗</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-sonar-surface dark:bg-sonar-dark-surface">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 border-t border-sonar-border py-8 dark:border-sonar-dark-border sm:flex-row sm:items-center sm:justify-between">
          <span className="text-lg font-bold tracking-[0.18em] text-sonar-text dark:text-sonar-dark-text">
            SONAR<span className="text-sonar-purple">.</span>
          </span>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted">
              Productos
            </span>

            <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted">
              La marca
            </span>

            <span className="text-xs text-sonar-muted dark:text-sonar-dark-muted">
              Contacto
            </span>
          </div>

          <p className="text-xs text-sonar-muted dark:text-sonar-dark-muted">
            © 2026 SONAR.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  const [systemDark, setSystemDark] = useState(() => {
    return window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
  })

  const isDark =
    theme === 'dark' ||
    (theme === 'system' && systemDark)

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const handleChange = (event) => {
      setSystemDark(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleChange
      )
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      isDark
    )

    try {
      localStorage.setItem('sonar-theme', theme)
    } catch {
    }
  }, [theme, isDark])

  return (
    <div className="min-h-screen bg-sonar-background text-sonar-text dark:bg-sonar-dark-background dark:text-sonar-dark-text">
      <Header
        theme={theme}
        setTheme={setTheme}
        isDark={isDark}
      />

      <main>
        <SearchStrip />
        <Hero />
        <Features />
        <DesignSection />
        <Specifications />
        <ClosingSection />
      </main>

      <Footer />
    </div>
  )
}