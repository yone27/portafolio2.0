import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

import './About.css';

function About() {
  const avatarRef = useRef(null);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  // Con el preload, normalmente la imagen ya está lista al montar.
  useEffect(() => {
    const img = avatarRef.current;
    if (img && img.complete && img.naturalWidth > 0) setAvatarLoaded(true);
  }, []);

  return (
    <section className="about section">
      <article className="about__info">
        <h1>
          <small>¡Hey! soy</small>
          Yoneiker González
        </h1>
        <h2 className="about__role">
          Desarrollador Full Stack · Especialista en Frontend (React + TypeScript)
        </h2>
        <p>
          Desarrollador web con más de 6 años de experiencia construyendo
          sistemas internos para el sector financiero: dashboards de métricas,
          paneles administrativos y flujos de aprobación. Especialista en React
          y TypeScript, con experiencia full stack en Nest.js y bases de datos
          relacionales. Actualmente lidero un equipo frontend de 2
          desarrolladores. Me enfoco en convertir datos de negocio en
          interfaces claras que los equipos usan a diario para decidir.
        </p>
        <ul className="icons">
          <li className="icon-box">
            <div className="icon">
              <Icon name="phone" />
            </div>
            <div className="info">
              <h3>Celular</h3>
              <p>+58 424 182 7991</p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <Icon name="envelope" />
            </div>
            <div className="info">
              <h3>Email</h3>
              <p>
                <a href="mailto: yonex27000@gmail.com">yonex27000@gmail.com</a>
              </p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <Icon name="map-pin" />
            </div>
            <div className="info">
              <h3>Ubicación</h3>
              <p>Caracas - Venezuela</p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <Icon name="link" />
            </div>
            <div className="info">
              <h3>Github</h3>
              <p>
                <a
                  href="https://github.com/yone27"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Github
                </a>
              </p>
            </div>
          </li>
        </ul>
      </article>
      <aside className="about__imgContainer">
        <figure
          className={avatarLoaded ? 'about__img' : 'about__img about__img--loading'}
          aria-busy={!avatarLoaded}
        >
          {!avatarLoaded && <span className="about__shimmer" aria-hidden="true" />}
          <img
            ref={avatarRef}
            onLoad={() => setAvatarLoaded(true)}
            onError={() => setAvatarLoaded(true)}
            className={avatarLoaded ? undefined : 'about__avatar--loading'}
            src="/avatar-v1.svg"
            alt="Ilustración de Yoneiker González"
            width="512"
            height="512"
            fetchpriority="high"
          />
        </figure>
      </aside>
    </section>
  );
}

export default About;
