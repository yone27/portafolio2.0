import React from 'react';

import './About.css';

function About() {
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
              <i className="fa fa-phone"></i>
            </div>
            <div className="info">
              <h4>Celular</h4>
              <p>+58 424 182 7991</p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <i className="fa fa-envelope"></i>
            </div>
            <div className="info">
              <h4>Email</h4>
              <p>
                <a href="mailto: yonex27000@gmail.com">yonex27000@gmail.com</a>
              </p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <i className="fa fa-map-pin"></i>
            </div>
            <div className="info">
              <h4>Ubicación</h4>
              <p>Caracas - Venezuela</p>
            </div>
          </li>
          <li className="icon-box">
            <div className="icon">
              <i className="fa fa-link"></i>
            </div>
            <div className="info">
              <h4>Github</h4>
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
        <figure className="about__img">
          <img src="/logo.svg" alt="Yoneiker Gonzalez" />
        </figure>
      </aside>
    </section>
  );
}

export default About;
