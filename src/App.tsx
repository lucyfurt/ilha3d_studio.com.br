export default function Ilha3DStudio() {
  const products = [
    {
      title: 'Suporte Gamer RGB',
      category: 'Decoração',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Miniatura Personalizada',
      category: 'Colecionáveis',
      image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Organizador de Mesa',
      category: 'Utilidades',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Peças Sob Demanda',
      category: 'Projetos Técnicos',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-cyan-900/20" />

        <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative z-10 max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur">
            Impressão 3D • Protótipos • Personalizados
          </div>

          <h1 className="mb-6 text-6xl font-black tracking-tight md:text-8xl">
            ILHA <span className="text-cyan-400">3D</span>
            <br />
            <span className="text-3xl font-light tracking-[0.4em] text-zinc-400 md:text-4xl">
              STUDIO
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-300 md:text-xl">
            Transformando ideias em realidade através da impressão 3D.
            Projetos criativos, peças sob demanda e soluções personalizadas em São Luís.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-bold text-black transition hover:scale-105 hover:bg-cyan-300">
              Ver Projetos
            </button>

            <button className="rounded-2xl border border-zinc-700 bg-zinc-900/50 px-8 py-4 text-lg font-semibold backdrop-blur transition hover:border-cyan-400 hover:text-cyan-300">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-cyan-400">PORTFÓLIO</p>
              <h2 className="text-4xl font-black md:text-6xl">
                Impressos em Destaque
              </h2>
            </div>

            <p className="max-w-xl text-zinc-400">
              Criações feitas com precisão e acabamento profissional para decoração,
              utilidades, projetos técnicos e peças personalizadas.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {products.map((item, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-500/40"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-cyan-400 px-3 py-1 text-sm font-semibold text-black">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>

                  <button className="text-cyan-400 transition hover:text-cyan-300">
                    Ver detalhes →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            {
              title: 'Impressão Sob Demanda',
              desc: 'Produção rápida de peças personalizadas para clientes e empresas.',
            },
            {
              title: 'Modelagem 3D',
              desc: 'Criação de modelos exclusivos para impressão e prototipagem.',
            },
            {
              title: 'Projetos Personalizados',
              desc: 'Soluções criativas para decoração, organização e engenharia.',
            },
          ].map((service, index) => (
            <div
              key={index}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur"
            >
              <div className="mb-6 h-14 w-14 rounded-2xl bg-cyan-400/10" />

              <h3 className="mb-4 text-2xl font-bold">{service.title}</h3>
              <p className="text-zinc-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-12 text-center backdrop-blur">
          <h2 className="mb-6 text-4xl font-black md:text-6xl">
            Sua ideia pode virar realidade.
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-300">
            Entre em contato e solicite um orçamento personalizado para o seu projeto em impressão 3D.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-bold text-black transition hover:scale-105 hover:bg-cyan-300">
              WhatsApp
            </button>

            <button className="rounded-2xl border border-zinc-700 px-8 py-4 text-lg font-semibold transition hover:border-cyan-400 hover:text-cyan-300">
              Instagram
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-10 text-center text-zinc-500">
        <p>© 2026 Ilha 3D Studio — Transformando ideias em realidade.</p>
      </footer>
    </div>
  )
}
