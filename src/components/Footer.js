import React from 'react'
import Icon from './Icon';
import './Footer.css';

function Footer() {
    return (
        <section className="footer icons icons--color4">
            <header>
                <h2>Contáctame:</h2>
            </header>
            <article className="icon-box">
                <aside className="icon">
                    <Icon name="phone" />
                </aside>
                <header className="info">
                    <h3>Celular</h3>
                    <p>+58 424 182 7991</p>
                </header>
            </article>
            <article className="icon-box">
                <aside className="icon">
                    <Icon name="envelope" />
                </aside>
                <header className="info">
                    <h3>Email</h3>
                    <p>yonex27000@gmail.com</p>
                </header>
            </article>
        </section>
    )
}

export default Footer
