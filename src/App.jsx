import { useEffect } from 'react'
import logo from './assets/canva/001e70fae41cef8345614bb039ca4eec.png'
import heroArt from './assets/canva/1973b7529956c499ed92751f3699c009.jpg'
import ornament from './assets/canva/ornament-transparent.png'
import monogram from './assets/canva/f94d8105bfb6798fdd722fc014b9a4b3.png'
import socialPhoto from './assets/canva/cc22f6abf9bc75eb97460a489cb84e0b.png'
import realTimePhoto from './assets/canva/683f329a7100db39d6ac4f11cce16aac.jpg'
import eventFilmPhoto from './assets/canva/dfaed7edde0a855a3e36cde4ea55d146.jpg'
import portfolioSM1 from './assets/canva/SM.jpeg'
import portfolioSM2 from './assets/canva/SM2.jpeg'
import portfolioSM3 from './assets/canva/SM3.jpeg'
import portfolioKL1 from './assets/canva/K_L.jpeg'
import portfolioKL2 from './assets/canva/K_L2.jpeg'
import portfolioKL3 from './assets/canva/K_L3.jpeg'
import portfolioLG1 from './assets/canva/lg_1.jpeg'
import portfolioLG2 from './assets/canva/lg_2.jpeg'
import portfolioLG3 from './assets/canva/lg_3.jpeg'

/* ─── Ornamento SVG inline ───────────────────────────────────────────────────
   Replica as letras "ELO" enormes e translúcidas vistas no Canva:
   arcos finos, cinza claro, sem depender do PNG filtrado.
   Cada ornamento é um fragmento diferente do logotipo para dar variedade.
─────────────────────────────────────────────────────────────────────────────*/

/** Ornamento esquerdo: arco grande + arco menor (inspirado no "O" e no "E") */
function OrnamentLeft({ color = 'currentColor', opacity = 0.13 }) {
  return (
    <svg
      viewBox="0 0 520 680"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', width: '100%', height: '100%' }}
    >
      {/* Grande arco — "O" */}
      <circle cx="260" cy="400" r="230" stroke={color} strokeWidth="1.6" opacity={opacity} />
      {/* Arco médio recortado — fragmento do "E" */}
      <path
        d="M 30 160 Q 80 80 200 110"
        stroke={color}
        strokeWidth="1.4"
        opacity={opacity * 0.7}
        strokeLinecap="round"
      />
      {/* Traço horizontal do "E" */}
      <line x1="30" y1="160" x2="180" y2="160" stroke={color} strokeWidth="1.2" opacity={opacity * 0.5} />
      <line x1="30" y1="200" x2="140" y2="200" stroke={color} strokeWidth="1.2" opacity={opacity * 0.5} />
      <line x1="30" y1="240" x2="180" y2="240" stroke={color} strokeWidth="1.2" opacity={opacity * 0.5} />
      {/* Arco menor no canto inferior */}
      <circle cx="60" cy="620" r="120" stroke={color} strokeWidth="1.4" opacity={opacity * 0.6} />
    </svg>
  )
}

/** Ornamento direito: dois arcos em cascata (fragmento do "O") */
function OrnamentRight({ color = 'currentColor', opacity = 0.13 }) {
  return (
    <svg
      viewBox="0 0 420 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', width: '100%', height: '100%' }}
    >
      <circle cx="220" cy="180" r="190" stroke={color} strokeWidth="1.6" opacity={opacity} />
      <circle cx="280" cy="420" r="130" stroke={color} strokeWidth="1.3" opacity={opacity * 0.65} />
    </svg>
  )
}

/* ─── Dados ──────────────────────────────────────────────────────────────────*/

const services = [
  {
    title: 'Social Media Content',
    image: socialPhoto,
    text: 'Produção estratégica de conteúdo para marcas, produtos e pessoas, criando presença digital com identidade, estética e conexão.',
  },
  {
    title: 'Real Time',
    image: realTimePhoto,
    text: 'Registro dinâmico de eventos com produção e publicação instantânea de conteúdos para redes sociais, conectando o público à experiência enquanto ela acontece.',
  },
  {
    title: 'Event Film',
    image: eventFilmPhoto,
    text: 'Filmes pós-evento com linguagem cinematográfica, desenvolvidos para eternizar emoções, atmosferas e momentos marcantes através de narrativas visuais.',
  },
]

const details = [
  {
    title: 'Cobertura em Real Time',
    text: [
      'Produção de conteúdo para marcas, produtos e pessoas, criando presença digital com identidade e conexão.',
      'Cada produção é desenvolvida de forma personalizada, respeitando a estética e linguagem visual de cada cliente.',
      'Indicado para: marcas, empresas, profissionais, criadores de conteúdo e pessoas que desejam fortalecer sua presença digital.',
    ],
  },
  {
    title: 'Social Media Content',
    text: [
      'Produção de conteúdo para marcas, produtos e pessoas, criando presença digital com identidade, estética e conexão.',
      'Cada produção é desenvolvida de forma personalizada, respeitando o estilo e a linguagem visual de cada cliente.',
      'Indicado para: marcas, empresas, profissionais, criadores de conteúdo e pessoas que desejam fortalecer sua presença digital.',
    ],
  },
  {
    title: 'Event Film',
    text: [
      'Filmes pós-evento com linguagem cinematográfica, criados para eternizar momentos, emoções e atmosferas de forma sensível e autêntica.',
      'Cada produção é desenvolvida de acordo com a identidade e estética de cada evento.',
      'Indicado para: casamentos, eventos sociais, celebrações, experiências intimistas, eventos corporativos e lançamentos.',
    ],
  },
]

const portfolio = [
  {
    title: 'S | M',
    images: [portfolioSM2, portfolioSM1, portfolioSM3],
  },
  {
    title: 'K | L',
    images: [portfolioKL3, portfolioKL2, portfolioKL1],
  },
  {
    title: 'L | G',
    images: [portfolioLG1, portfolioLG2, portfolioLG3],
  },
]

/* ─── Scroll reveal ──────────────────────────────────────────────────────────*/

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ─── App ────────────────────────────────────────────────────────────────────*/

export default function App() {
  useReveal()

  return (
    <>
      {/* Fonte elegante via Google Fonts */}
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <style>{`
        /* ── Reset & tokens ── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        :root {
          --cream:      #f0ebe0;
          --cream-dark: #e8e2d6;
          --ink:        #1a1a1a;
          --ink-soft:   #2e2e2e;
          --muted:      rgba(26,26,26,0.55);
          --line:       rgba(26,26,26,0.14);
          --font-serif: 'Cormorant Garamond', Georgia, serif;
          --font-sans:  'Montserrat', system-ui, sans-serif;
        }

        body {
          background: var(--cream);
          color: var(--ink);
          font-family: var(--font-sans);
          min-width: 320px;
          overflow-x: hidden;
        }

        img { display: block; max-width: 100%; }
        a   { color: inherit; text-decoration: none; }

        /* ── Reveal animation ── */
        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 900ms cubic-bezier(0.2,0.8,0.2,1),
                      transform 900ms cubic-bezier(0.2,0.8,0.2,1);
        }
        .reveal.revealed { opacity: 1; transform: translateY(0); }
        .reveal.delay-1  { transition-delay: 180ms; }
        .reveal.delay-2  { transition-delay: 360ms; }
        .reveal.delay-3  { transition-delay: 540ms; }

        /* ════════════════════════════════════════════════════
           1. HERO — fundo escuro com foto, logo centralizado
        ════════════════════════════════════════════════════ */
        .hero {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 100svh;
          text-align: center;
          overflow: hidden;
          isolation: isolate;
        }
        .hero__bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 47%;
          filter: grayscale(1) brightness(0.6) contrast(1.1);
          animation: slowZoom 22s ease-in-out infinite alternate;
          z-index: -2;
        }
        .hero__shade {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(90deg,  rgba(0,0,0,.28) 0%, rgba(0,0,0,.04) 50%, rgba(0,0,0,.28) 100%),
            linear-gradient(180deg, rgba(0,0,0,.12) 0%, rgba(0,0,0,.02) 42%, rgba(0,0,0,.24) 100%);
        }
        .hero__center {
          display: grid;
          gap: clamp(18px, 2.4vw, 38px);
          place-items: center;
          width: min(86vw, 760px);
          color: #f5f0e8;
        }
        .hero__logo {
          width: min(42vw, 560px);
          min-width: 280px;
          filter: drop-shadow(0 18px 36px rgba(0,0,0,.36));
          animation: fadeDown 1.1s cubic-bezier(0.2,0.8,0.2,1) both;
        }
        .hero__subtitle {
          font-family: var(--font-sans);
          font-size: clamp(.75rem, 1.1vw, 1rem);
          font-weight: 400;
          letter-spacing: .38em;
          text-transform: uppercase;
          color: rgba(245,240,232,.82);
          animation: fadeDown 1.1s cubic-bezier(0.2,0.8,0.2,1) .18s both;
        }
        .hero__cta {
          margin-top: 8px;
          border: 1.5px solid rgba(245,240,232,.8);
          padding: 16px 52px;
          font-family: var(--font-sans);
          font-size: clamp(.78rem, 1vw, .95rem);
          font-weight: 400;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: rgba(245,240,232,.9);
          background: rgba(0,0,0,.08);
          cursor: default;
          animation: fadeDown 1.1s cubic-bezier(0.2,0.8,0.2,1) .36s both;
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowZoom {
          from { transform: scale(1); }
          to   { transform: scale(1.07); }
        }

        /* ════════════════════════════════════════════════════
           2. ABOUT — fundo escuro, ornamento PNG à esquerda
        ════════════════════════════════════════════════════ */
        .about {
          position: relative;
          background: #0e0d0b;
          overflow: hidden;
          padding: clamp(72px, 10vw, 140px) clamp(28px, 6vw, 96px);
        }
        .about__frame {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 96px);
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }
        .about__ornament-wrap {
          position: relative;
          width: 100%;
          /* empurra levemente para fora da borda esquerda */
          margin-left: clamp(-120px, -8vw, -60px);
        }
        .about__ornament-wrap img {
          width: 100%;
          max-width: none;
          /* PNG original do cliente — mantém como está */
          opacity: 1;
          filter: brightness(1.05);
        }
        .about__copy {
          display: grid;
          gap: clamp(20px, 2.8vw, 36px);
          color: #e8e3d8;
        }
        .eyebrow {
          font-size: .72rem;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: rgba(232,227,216,.52);
        }
        .about__copy h2 {
          font-family: var(--font-serif);
          font-size: clamp(3.8rem, 6.5vw, 6.8rem);
          font-weight: 400;
          line-height: .96;
          color: #f5f0e8;
        }
        .about__copy p {
          font-size: clamp(1.05rem, 1.4vw, 1.45rem);
          font-weight: 300;
          letter-spacing: .04em;
          line-height: 1.52;
          color: rgba(232,227,216,.78);
        }

        /* ════════════════════════════════════════════════════
           3. SERVICES — fundo escuro, grid 3 colunas
        ════════════════════════════════════════════════════ */
        .services {
          background: #0e0d0b;
          padding: clamp(64px, 9vw, 120px) clamp(28px, 6vw, 96px);
          display: grid;
          gap: clamp(48px, 6vw, 80px);
        }
        .services__heading {
          display: grid;
          gap: 18px;
          justify-items: center;
          text-align: center;
          color: #f5f0e8;
        }
        .services__heading img {
          width: clamp(64px, 5.5vw, 96px);
          opacity: .38;
          animation: pulse 5s ease-in-out infinite;
        }
        .services__heading h2 {
          font-family: var(--font-serif);
          font-size: clamp(3.2rem, 5.5vw, 6rem);
          font-weight: 400;
          line-height: 1;
          color: #f5f0e8;
        }
        .services__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0,1fr));
          gap: clamp(16px, 2vw, 28px);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .card {
          position: relative;
          display: grid;
          grid-template-rows: auto 1fr;
          border: 1px solid rgba(240,235,225,.18);
          background: rgba(0,0,0,.45);
          overflow: hidden;
          transition: transform 400ms ease, border-color 400ms ease;
        }
        .card:hover { transform: translateY(-7px); border-color: rgba(240,235,225,.45); }
        .card__img {
          position: relative;
          overflow: hidden;
          aspect-ratio: 4/4.8;
        }
        .card__img img {
          width: 100%; height: 100%;
          object-fit: cover;
          filter: saturate(.48) brightness(.72) contrast(1.08);
          transition: transform 700ms ease, filter 700ms ease;
        }
        .card:hover .card__img img {
          transform: scale(1.06);
          filter: saturate(.68) brightness(.82) contrast(1.1);
        }
        .card__img::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,.68));
        }
        .card__num {
          position: absolute;
          right: 16px; bottom: 14px;
          z-index: 1;
          font-family: var(--font-serif);
          font-size: clamp(2rem, 3.5vw, 3.8rem);
          color: rgba(245,240,232,.82);
          line-height: 1;
        }
        .card__body {
          display: grid;
          gap: 14px;
          padding: clamp(20px, 2.4vw, 32px);
          color: #e8e3d8;
        }
        .card__body h3 {
          font-family: var(--font-serif);
          font-size: clamp(1.4rem, 2.2vw, 2rem);
          font-weight: 400;
          line-height: 1.08;
          color: #f5f0e8;
        }
        .card__body p {
          font-size: clamp(.9rem, 1.1vw, 1.02rem);
          font-weight: 300;
          line-height: 1.7;
          color: rgba(232,227,216,.72);
        }
        .portfolio {
          padding-top: clamp(64px, 9vw, 124px);
        }
        .portfolio .card__img,
        .portfolio__gallery {
          aspect-ratio: 4/5.15;
        }
        .portfolio__gallery {
          position: relative;
          overflow: hidden;
        }
        .portfolio__gallery img {
          position: absolute;
          inset: 0;
          opacity: 0;
        }
        .portfolio__gallery img:first-child {
          position: relative;
          opacity: 1;
        }
        .portfolio-card:hover .portfolio__gallery img {
          animation: portfolioSwap 3.9s ease-in-out infinite;
        }
        .portfolio-card:hover .portfolio__gallery img:nth-child(1) { animation-delay: 0s; }
        .portfolio-card:hover .portfolio__gallery img:nth-child(2) { animation-delay: 1.3s; }
        .portfolio-card:hover .portfolio__gallery img:nth-child(3) { animation-delay: 2.6s; }
        .portfolio-card:hover .portfolio__gallery img:first-child {
          opacity: 0;
        }
        .portfolio__dots {
          position: absolute;
          left: 18px;
          bottom: 18px;
          z-index: 2;
          display: flex;
          gap: 8px;
        }
        .portfolio__dots span {
          width: 7px;
          height: 7px;
          border: 1px solid rgba(245,240,232,.78);
          border-radius: 999px;
          background: rgba(245,240,232,.28);
        }
        .portfolio .card__body {
          min-height: 112px;
          place-items: center;
          text-align: center;
        }
        .portfolio .card__body h3 {
          font-family: var(--font-sans);
          font-size: clamp(1.3rem, 2vw, 2rem);
          letter-spacing: .22em;
          text-transform: uppercase;
        }
        @keyframes portfolioSwap {
          0%, 8% { opacity: 0; transform: scale(1.04); }
          16%, 38% { opacity: 1; transform: scale(1.08); }
          46%, 100% { opacity: 0; transform: scale(1.12); }
        }

        @keyframes pulse {
          0%,100% { opacity: .28; transform: scale(1); }
          50%      { opacity: .48; transform: scale(1.04); }
        }

        /* ════════════════════════════════════════════════════
           4. DETAILS — grid 3 colunas com separadores
        ════════════════════════════════════════════════════ */
        .details {
          background: #0f0e0c;
          padding: clamp(56px, 8vw, 110px) clamp(28px, 6vw, 96px);
        }
        .details__heading {
          display: grid;
          justify-items: center;
          gap: 14px;
          max-width: 1200px;
          margin: 0 auto clamp(34px, 5vw, 64px);
          text-align: center;
        }
        .details__heading h2 {
          font-family: var(--font-serif);
          font-size: clamp(3rem, 7vw, 6rem);
          font-weight: 300;
          line-height: .95;
          color: #f5f0e8;
        }
        .details__heading span {
          width: min(180px, 34vw);
          height: 1px;
          background: rgba(240,235,225,.32);
        }
        .details__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0,1fr));
          gap: 1px;
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(240,235,225,.12);
          border: 1px solid rgba(240,235,225,.12);
        }
        .detail-card {
          display: grid;
          align-content: start;
          gap: 16px;
          min-height: 520px;
          padding: clamp(24px, 3vw, 42px);
          background: #0f0e0c;
          color: #e8e3d8;
        }
        .detail-card__num {
          font-family: var(--font-serif);
          font-size: clamp(2.6rem, 4.5vw, 4.2rem);
          color: rgba(232,227,216,.3);
          line-height: 1;
        }
        .detail-card h3 {
          font-family: var(--font-serif);
          font-size: clamp(1.3rem, 2vw, 1.9rem);
          font-weight: 400;
          line-height: 1.1;
          color: #f5f0e8;
        }
        .detail-card p {
          font-size: clamp(.9rem, 1.1vw, 1.02rem);
          font-weight: 300;
          line-height: 1.72;
          color: rgba(232,227,216,.65);
        }

        /* ════════════════════════════════════════════════════
           5. CONTACT — fundo CREME, ornamentos SVG finos
        ════════════════════════════════════════════════════ */
        .contact {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 80svh;
          overflow: hidden;
          background: var(--cream);
          text-align: center;
          isolation: isolate;
        }

        /* Ornamentos SVG posicionados nas laterais */
        .contact__orn {
          position: absolute;
          pointer-events: none;
          z-index: 0;
        }
        /* Esquerdo: grande, saindo pela borda inferior-esquerda */
        .contact__orn--left {
          left: -6%;
          bottom: -12%;
          width: clamp(280px, 34vw, 520px);
          /* Cor: cinza escuro translúcido sobre fundo creme */
          color: #1a1a1a;
        }
        /* Direito: menor, canto superior-direito */
        .contact__orn--right {
          right: -5%;
          top: -8%;
          width: clamp(200px, 26vw, 400px);
          color: #1a1a1a;
        }

        .contact__content {
          position: relative;
          z-index: 1;
          display: grid;
          gap: clamp(14px, 2vw, 28px);
          justify-items: center;
          width: min(86vw, 680px);
        }
        .contact__logo {
          width: min(32vw, 480px);
          min-width: 240px;
          filter: brightness(0); /* logo preto sobre fundo creme */
        }
        .contact__subtitle {
          font-family: var(--font-sans);
          font-size: clamp(.7rem, .95vw, .9rem);
          font-weight: 400;
          letter-spacing: .38em;
          text-transform: uppercase;
          color: var(--ink);
        }
        .contact__link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: min(100%, 400px);
          min-height: 72px;
          border: 1.5px solid var(--ink);
          padding: 18px 48px;
          font-family: var(--font-serif);
          font-size: clamp(1.4rem, 1.7vw, 1.95rem);
          font-weight: 400;
          letter-spacing: .08em;
          text-transform: uppercase;
          text-decoration: underline;
          text-underline-offset: .14em;
          color: var(--ink);
          background: transparent;
          transition: background 250ms ease, color 250ms ease, transform 250ms ease;
        }
        .contact__link:hover {
          background: var(--ink);
          color: var(--cream);
          transform: translateY(-2px);
        }

        /* ════════════════════════════════════════════════════
           Responsivo
        ════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .about__frame,
          .services__grid,
          .details__grid {
            grid-template-columns: 1fr;
          }
          .about__ornament-wrap {
            margin-left: -10vw;
            justify-self: center;
          }
          .detail-card { min-height: auto; }
        }

        @media (max-width: 520px) {
          .hero__logo  { min-width: 0; width: min(78vw, 340px); }
          .contact__logo { min-width: 0; }
          .contact__link { min-width: min(100%, 280px); min-height: 60px; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 1ms !important;
            transition-duration: 1ms !important;
          }
        }
      `}</style>

      <main>

        {/* ── 1. HERO ─────────────────────────────────────── */}
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero__bg" src={heroArt} alt="" />
          <div className="hero__shade" />
          <div className="hero__center">
            <img className="hero__logo" src={logo} alt="ELO" />
            <p className="hero__subtitle" id="hero-title">Creativity and Arts</p>
            <div className="hero__cta">Eternizando o sagrado</div>
          </div>
        </section>

        {/* ── 2. ABOUT ────────────────────────────────────── */}
        <section className="about" aria-labelledby="about-title">
          <div className="about__frame">
            <div className="about__ornament-wrap reveal">
              <img src={ornament} alt="" />
            </div>
            <div className="about__copy reveal delay-1">
              <p className="eyebrow">Nossa história</p>
              <h2 id="about-title">Quem<br />somos</h2>
              <p>
                A ELO nasce da conexão entre duas amigas movidas por um mesmo
                propósito: registrar, comunicar e eternizar aquilo que é sagrado.
              </p>
              <p>
                Acreditamos que existem momentos que não podem apenas ser vistos —
                eles precisam ser sentidos, lembrados e vividos novamente através
                da memória.
              </p>
              <p>
                Por isso, usamos um olhar sensível e intencional para transformar
                conexões reais em narrativas autênticas, carregadas de significado,
                beleza e verdade.
              </p>
              <p>
                Mais do que criar imagens, buscamos eternizar sentimentos, detalhes
                e atmosferas que tornam cada história única.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3. SERVICES ─────────────────────────────────── */}
        <section className="services" aria-labelledby="services-title">
          <div className="services__heading reveal">
            <img src={monogram} alt="" />
            <h2 id="services-title">O que fazemos?</h2>
          </div>
          <div className="services__grid">
            {services.map((s, i) => (
              <article
                className={`card reveal delay-${i + 1}`}
                key={s.title}
              >
                <div className="card__img">
                  <img src={s.image} alt="" />
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="card__body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── 4. DETAILS ──────────────────────────────────── */}
        <section className="details" aria-labelledby="details-title">
          <div className="details__heading reveal">
            <h2 id="details-title">Como Funciona</h2>
            <span aria-hidden="true" />
          </div>
          <div className="details__grid">
            {details.map((d, i) => (
              <article
                className={`detail-card reveal delay-${i + 1}`}
                key={d.title}
              >
                <span className="detail-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.title}</h3>
                {d.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </article>
            ))}
          </div>
        </section>

        {/* ── 5. PORTFOLIO ───────────────────────────────── */}
        <section className="services portfolio" aria-labelledby="portfolio-title">
          <div className="services__heading reveal">
            <img src={monogram} alt="" />
            <h2 id="portfolio-title">Portfólio</h2>
          </div>
          <div className="services__grid">
            {portfolio.map((item, i) => (
              <article
                className={`card portfolio-card reveal delay-${i + 1}`}
                key={item.title}
              >
                <div className="card__img portfolio__gallery">
                  {item.images.map((image, imageIndex) => (
                    <img src={image} alt="" key={image} style={{ '--image-index': imageIndex }} />
                  ))}
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="portfolio__dots" aria-hidden="true">
                    {item.images.map((image) => (
                      <span key={`${item.title}-${image}`} />
                    ))}
                  </div>
                </div>
                <div className="card__body">
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── 6. CONTACT ──────────────────────────────────── */}
        {/*
          Ornamentos SVG inline — arcos finos e cinza translúcido
          como na IMAGEM 1 de referência. Sem PNG filtrado, sem traço grosso.
        */}
        <section className="contact" aria-labelledby="contact-title">

          {/* Ornamento esquerdo — arcos elegantes, cinza claro */}
          <div className="contact__orn contact__orn--left">
            <OrnamentLeft color="#1a1a1a" opacity={0.12} />
          </div>

          {/* Ornamento direito */}
          <div className="contact__orn contact__orn--right">
            <OrnamentRight color="#1a1a1a" opacity={0.10} />
          </div>

          <div className="contact__content reveal">
            <img className="contact__logo" src={logo} alt="ELO" />
            <p className="contact__subtitle" id="contact-title">Creativity and Arts</p>
            <a
              className="contact__link"
              href="https://www.instagram.com/elocreativity.arts/"
              target="_blank"
              rel="noreferrer"
            >
              Fale conosco
            </a>
          </div>
        </section>

      </main>
    </>
  )
}
