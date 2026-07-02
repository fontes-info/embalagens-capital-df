import Image from "next/image";

const telefones = [
  { label: "(61) 3041-2626", href: "tel:+556130412626" },
  { label: "(61) 3358-2626", href: "tel:+556133582626" },
  { label: "(61) 3032-6262", href: "tel:+556130326262" },
];

const endereco = "ADE Conjunto 1, Lote 4 — Brasília-DF, CEP 72314-701";

const produtos = [
  {
    nome: "Guardanapos e papéis",
    descricao:
      "Guardanapos de alta qualidade, folhas simples 100% celulose, papéis para uso comercial.",
    icone: "🧻",
  },
  {
    nome: "Potes e embalagens plásticas",
    descricao:
      "Potes plásticos com tampa em diversos tamanhos para alimentos e delivery.",
    icone: "🥡",
  },
  {
    nome: "Descartáveis",
    descricao:
      "Copos, pratos, talheres e bandejas descartáveis para bares, restaurantes e eventos.",
    icone: "🥤",
  },
  {
    nome: "Sacos e sacolas",
    descricao:
      "Sacolas plásticas, sacos de papel e embalagens para transporte e presente.",
    icone: "🛍️",
  },
  {
    nome: "Embalagens para delivery",
    descricao:
      "Marmitas, caixas para lanches e pizzas e tudo para o seu serviço de entrega.",
    icone: "📦",
  },
  {
    nome: "Higiene e limpeza",
    descricao:
      "Luvas, toucas e itens de apoio para cozinhas profissionais e comércio.",
    icone: "🧤",
  },
];

const diferenciais = [
  {
    titulo: "Mais de 20 anos de mercado",
    texto:
      "Tradição e confiança atendendo Brasília e entorno desde o início dos anos 2000.",
  },
  {
    titulo: "Preço de atacado",
    texto:
      "Condições especiais para comércios, restaurantes, lanchonetes e revendedores.",
  },
  {
    titulo: "Variedade em um só lugar",
    texto:
      "Linha completa de embalagens, descartáveis e papéis para o seu negócio.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-ink">
      {/* Faixa superior com telefones */}
      <div className="bg-brand-dark text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 sm:justify-between">
          <span className="hidden sm:inline">
            Atacadista de embalagens em Brasília-DF
          </span>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {telefones.map((tel) => (
              <a key={tel.href} href={tel.href} className="hover:underline">
                📞 {tel.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Cabeçalho */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo-capital-embalagens.jpeg"
              alt="Logo Capital Atacadista de Embalagens"
              width={56}
              height={56}
              className="rounded-full border border-zinc-200"
              priority
            />
            <span className="leading-tight">
              <span className="block text-xl font-bold italic text-brand">
                CAPITAL
              </span>
              <span className="block text-[0.65rem] font-semibold tracking-wide">
                ATACADISTA DE EMBALAGENS
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#produtos" className="hover:text-brand">
              Produtos
            </a>
            <a href="#sobre" className="hover:text-brand">
              Sobre
            </a>
            <a href="#contato" className="hover:text-brand">
              Contato
            </a>
          </nav>
          <a
            href={telefones[0].href}
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Fale conosco
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b-4 border-accent bg-gradient-to-br from-brand to-brand-dark text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:py-24">
            <div className="flex-1 text-center md:text-left">
              <p className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-sm font-bold text-ink">
                Há mais de 20 anos no mercado 📦
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Embalagens no atacado para o seu negócio em Brasília e entorno
              </h1>
              <p className="mt-4 text-lg text-green-50">
                Descartáveis, papéis, potes, sacolas e embalagens para delivery
                com preço de atacado e atendimento de quem conhece o mercado.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                <a
                  href={telefones[0].href}
                  className="rounded-full bg-accent px-6 py-3 font-bold text-ink transition hover:brightness-95"
                >
                  Ligar agora
                </a>
                <a
                  href="https://www.instagram.com/capitalembalagens_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-brand"
                >
                  @capitalembalagens_
                </a>
              </div>
            </div>
            <div className="shrink-0">
              <Image
                src="/logo-capital-embalagens.jpeg"
                alt="Capital Atacadista de Embalagens — logo com a Catedral de Brasília"
                width={280}
                height={280}
                className="rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </section>

        {/* Produtos */}
        <section id="produtos" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold">Nossos produtos</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-zinc-600">
            Linha completa de embalagens e descartáveis para comércios,
            restaurantes, lanchonetes e eventos.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <div
                key={produto.nome}
                className="rounded-xl border border-zinc-200 p-6 shadow-sm transition hover:border-brand hover:shadow-md"
              >
                <span className="text-4xl" aria-hidden>
                  {produto.icone}
                </span>
                <h3 className="mt-3 text-lg font-bold text-brand-dark">
                  {produto.nome}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {produto.descricao}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre / diferenciais */}
        <section id="sobre" className="bg-zinc-50 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-3xl font-bold">
              Por que comprar na Capital?
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {diferenciais.map((item) => (
                <div
                  key={item.titulo}
                  className="rounded-xl bg-white p-6 text-center shadow-sm"
                >
                  <h3 className="text-lg font-bold text-brand">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold">Fale com a gente</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 p-6 text-center">
              <h3 className="font-bold text-brand-dark">Telefones</h3>
              <ul className="mt-3 space-y-1">
                {telefones.map((tel) => (
                  <li key={tel.href}>
                    <a href={tel.href} className="text-brand hover:underline">
                      {tel.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-200 p-6 text-center">
              <h3 className="font-bold text-brand-dark">Endereço</h3>
              <p className="mt-3 text-sm text-zinc-600">{endereco}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 p-6 text-center">
              <h3 className="font-bold text-brand-dark">Instagram</h3>
              <a
                href="https://www.instagram.com/capitalembalagens_"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-brand hover:underline"
              >
                @capitalembalagens_
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="border-t-4 border-accent bg-brand-dark text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-6 text-center text-sm">
          <p className="font-semibold">
            Capital Atacadista de Embalagens — Brasília-DF
          </p>
          <p className="text-green-100">{endereco}</p>
          <p className="text-green-100">
            {telefones.map((tel) => tel.label).join(" · ")}
          </p>
        </div>
      </footer>
    </div>
  );
}
