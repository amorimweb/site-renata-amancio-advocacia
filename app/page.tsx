'use client';
import { site } from './config';
import { useEffect, useState } from 'react';

const Arrow = () => <span aria-hidden>↗</span>;

export default function Page() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('seen')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar uma conversa com ' + site.name + '.')}`;
  const tel = `tel:+${site.whatsapp}`;
  const cta = 'Fale com a advogada';

  return (
    <main>
      <header>
        <a className="brand" href="#inicio"><b>{site.monogram}</b><span>{site.short}</span></a>
        <button className="menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="nav" aria-label={menu ? 'Fechar menu' : 'Abrir menu'}>{menu ? 'Fechar' : 'Menu'}</button>
        <nav id="nav" className={menu ? 'open' : ''} aria-label="Navegação principal">
          <a href="#atuacao" onClick={() => setMenu(false)}>Atuação</a>
          <a href="#escritorio" onClick={() => setMenu(false)}>Sobre</a>
          <a href="#contato" onClick={() => setMenu(false)}>Contato</a>
          <a className="navCta" href={wa}>Agendar <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <span className="quoteMark" aria-hidden="true">&ldquo;</span>
        <div className="heroCopy reveal">
          <small>{site.kicker}</small>
          <h1>{site.title}</h1>
          <p>{site.intro}</p>
          <div className="actions">
            <a className="primary" href={wa}>{cta} <Arrow /></a>
            <a className="textLink" href="#atuacao">Conheça a atuação ↓</a>
          </div>
        </div>
      </section>

      <section className="manifest reveal">
        <blockquote>&ldquo;{site.quote}&rdquo;</blockquote>
        <span>— 01 · NOSSA VISÃO</span>
      </section>

      <section className="areas" id="atuacao">
        <div className="sectionHead reveal">
          <span>02 · ÁREAS DE ATUAÇÃO</span>
          <h2>Orientação antes<br />da urgência.</h2>
        </div>
        <div className="magList">
          {site.areas.map((a, i) => (
            <div className="magItem reveal" key={a[0]}>
              <span className="magNum">0{i + 1}</span>
              <div className="magBody">
                <h3>{a[0]}</h3>
                <p>{a[1]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="escritorio">
        <div className="aboutCopy reveal">
          <span>03 · SOBRE</span>
          <h2>Consultoria que<br />antecipa decisões.</h2>
          <p>{site.about}</p>
          <ul>
            {site.values.map((v) => (
              <li key={v}><b>✓</b>{v}</li>
            ))}
          </ul>
          <a className="textLink" href={wa}>Converse sobre seu caso <Arrow /></a>
        </div>
        <div className="aboutVisual reveal" aria-hidden="true">
          <img src="/office.jpg" alt="" loading="lazy" decoding="async" />
          <div className="visualBlock" />
          <div className="stamp">{site.monogram}<small>PARAUAPEBAS · PA</small></div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contactTitle reveal">
          <small>04 · CONTATO</small>
          <h2>Vamos conversar?</h2>
          <p>Agende uma conversa inicial para apresentar sua demanda.</p>
          <a className="primary light" href={wa}>Abrir WhatsApp <Arrow /></a>
        </div>
        <div className="contactInfo reveal">
          <div><small>ENDEREÇO</small><p>{site.address}</p><a href={site.map}>Ver no Google Maps <Arrow /></a></div>
          <div><small>TELEFONE</small><p><a href={tel}>{site.phone}</a></p></div>
        </div>
      </section>

      <footer>
        <div className="footTop">
          <div className="footBrand">
            <div className="brand"><b>{site.monogram}</b><span>{site.short}</span></div>
            <p>{site.about}</p>
          </div>
          <div className="footCol">
            <small>NAVEGUE</small>
            <a href="#atuacao">Atuação</a>
            <a href="#escritorio">Sobre</a>
            <a href="#contato">Contato</a>
          </div>
          <div className="footCol">
            <small>ATENDIMENTO</small>
            <span>{site.address}</span>
            <a href={tel}>{site.phone}</a>
            <a href={wa}>WhatsApp</a>
          </div>
        </div>
        <div className="footBottom">
          <span>© 2026 {site.short}</span>
          <p>Conteúdo com caráter informativo. Não substitui a análise individual de uma advogada.</p>
        </div>
      </footer>

      <a className="whatsapp" href={wa} aria-label="Falar pelo WhatsApp">WhatsApp</a>
    </main>
  );
}
