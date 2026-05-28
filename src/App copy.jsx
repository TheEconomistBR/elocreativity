import logo from './assets/canva/001e70fae41cef8345614bb039ca4eec.png'
import heroArt from './assets/canva/1973b7529956c499ed92751f3699c009.jpg'
import ornament from './assets/canva/ornament-transparent.png'
import monogram from './assets/canva/f94d8105bfb6798fdd722fc014b9a4b3.png'
import socialPhoto from './assets/canva/cc22f6abf9bc75eb97460a489cb84e0b.png'
import realTimePhoto from './assets/canva/683f329a7100db39d6ac4f11cce16aac.jpg'
import eventFilmPhoto from './assets/canva/dfaed7edde0a855a3e36cde4ea55d146.jpg'
import './App.css'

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
    title: 'Cobertura em Tempo Real',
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

function App() {
  return (
    <main className="site-shell">
      <section className="hero-section panel" aria-labelledby="hero-title">
        <img className="hero-bg" src={heroArt} alt="" />
        <div className="hero-shade" />
        <div className="hero-center">
          <img className="hero-logo reveal delay-1" src={logo} alt="ELO" />
          <h1 id="hero-title" className="reveal delay-2">
            Creativity and Arts
          </h1>
          <div className="hero-cta reveal delay-2">Eternizando o sagrado</div>
        </div>
      </section>

      <section className="about-section panel" aria-labelledby="about-title">
        <div className="about-frame">
          <div className="about-mark reveal">
            <img src={ornament} alt="" />
          </div>
          <div className="about-copy reveal">
            <h2 id="about-title">Quem somos</h2>
            <p>
              A ELO nasce da conexão entre duas amigas movidas por um mesmo
              propósito: registrar, comunicar e eternizar aquilo que é sagrado.
            </p>
            <p>
              Acreditamos que existem momentos que não podem apenas ser vistos,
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

      <section className="services-section panel" aria-labelledby="services-title">
        <div className="section-heading reveal">
          <img src={monogram} alt="" />
          <h2 id="services-title">O que fazemos?</h2>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card reveal" style={{ '--i': index }} key={service.title}>
              <div className="service-image">
                <img src={service.image} alt="" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="details-section panel" aria-label="Servicos detalhados">
        <div className="detail-stack">
          {details.map((detail, index) => (
            <article className="detail-card reveal" style={{ '--i': index }} key={detail.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{detail.title}</h3>
              {detail.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section panel" aria-labelledby="contact-title">
        <img className="contact-ornament contact-ornament-top reveal" src={ornament} alt="" />
        <img className="contact-ornament contact-ornament-bottom reveal delay-1" src={ornament} alt="" />
        <div className="contact-content reveal">
          <img className="contact-logo" src={logo} alt="ELO" />
          <h2 id="contact-title">Creativity and Arts</h2>
          <a className="contact-link" href="https://www.instagram.com/elocreativity.arts/" target="_blank" rel="noreferrer">
            Fale conosco
          </a>
        </div>
      </section>
    </main>
  )
}

export default App

